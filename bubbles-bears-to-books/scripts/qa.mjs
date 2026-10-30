import { chromium } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, writeFile, stat, access } from 'node:fs/promises';
import path from 'node:path';
import {staticTestServer} from './static-test-server.mjs';

// The preview server is deliberately managed by the caller.
const fixture = process.env.QA_USE_FIXTURE ? await staticTestServer() : null;
const base = fixture?.url || process.env.QA_BASE_URL;
if (!base) {
  console.error('QA_BASE_URL is required and must point to a running preview server.');
  process.exit(1);
}
const baseUrl = new URL(base);
if (!['http:', 'https:'].includes(baseUrl.protocol)) throw new Error('QA_BASE_URL must use HTTP or HTTPS');
const outputDir = path.resolve('qa');
const staticDir = !fixture && process.env.QA_STATIC_DIR ? path.resolve(process.env.QA_STATIC_DIR) : null;
async function staticPath(url) {
  const pathname = decodeURIComponent(new URL(url).pathname);
  let file = path.resolve(staticDir, '.' + pathname);
  if (file !== staticDir && !file.startsWith(staticDir + path.sep)) throw new Error('Path outside export');
  if ((await stat(file)).isDirectory()) file = path.join(file, 'index.html');
  await access(file); return file;
}
async function serveExport(context) {
  if (!staticDir) return;
  await context.route('**/*', async route => {
    if (new URL(route.request().url()).origin !== baseUrl.origin) return route.abort();
    try { await route.fulfill({ path: await staticPath(route.request().url()) }); }
    catch { await route.fulfill({ status:404, contentType:'text/html', body:'Not found' }); }
  });
}
await mkdir(path.join(outputDir, 'screenshots'), { recursive: true });

const pages = [
  ['home', '/'],
  ['location', '/locations/southpointe/'],
  ['program', '/programs/preschool/'],
  ['tour', '/book-a-tour/'],
  ['finder', '/classroom-finder/'],
];
const sizes = [{ width: 390, height: 844 }, { width: 1440, height: 1000 }];
const results = { baseUrl: baseUrl.origin, startedAt: new Date().toISOString(), checks: [], errors: [], links: [] };
const axeResults = [];
const links = new Set();
const failures = [];
const recordFailure = (name, message) => { failures.push({ name, message }); console.error(`FAIL ${name}: ${message}`); };
const check = (name, ok, details = {}) => {
  results.checks.push({ name, ok, ...details });
  if (!ok) recordFailure(name, details.message || 'Check failed');
};
const tags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22a', 'wcag22aa'];

let browser;
try {
  const packaged = process.env.USE_PACKAGED_CHROMIUM ? (await import('@sparticuz/chromium')).default : null;
  browser = await chromium.launch({ headless: true, ...(packaged ? { executablePath: await packaged.executablePath(), args: ['--no-sandbox', '--disable-dev-shm-usage'] } : {}), ...(process.env.CHROME_EXECUTABLE_PATH ? { executablePath: process.env.CHROME_EXECUTABLE_PATH } : {}) });
  for (const size of sizes) {
    const context = await browser.newContext({ viewport: size, deviceScaleFactor: 1 });
    await serveExport(context);
    for (const [name, route] of pages) {
      const page = await context.newPage();
      const label = `${name}-${size.width}`;
      try {
        const response = await page.goto(new URL(route, baseUrl).href, { waitUntil: 'networkidle', timeout: 30000 });
        check(`${label}: page response`, !!response && response.ok(), { status: response?.status() ?? null });
        await prepareScreenshot(page);
        await page.screenshot({type:"jpeg",quality:85, path: path.join(outputDir, 'screenshots', `${label}.jpg`), fullPage: true });
        if(name==='home'&&size.width===1440)await page.screenshot({type:"jpeg",quality:85,path:path.join(outputDir,'screenshots','home-desktop.jpg'),fullPage:false});
        await audit(page, label);
        await collectLinks(page);
        if (name === 'home' && size.width === 390) {
          const toggle=page.getByRole('button',{name:'Open navigation'});
          await toggle.click();
          check('mobile navigation: opens',await page.getByRole('button',{name:'Close navigation'}).getAttribute('aria-expanded')==='true');
          await page.getByRole('link',{name:'Our approach',exact:true}).first().press('Escape');
          check('mobile navigation: escape closes',await page.getByRole('button',{name:'Open navigation'}).getAttribute('aria-expanded')==='false');
        }
        if (name === 'finder') await exerciseFinder(page, size.width);
        if (name === 'tour') await exerciseTour(page, size.width);
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        results.errors.push({ name: label, message });
        recordFailure(label, message);
      } finally {
        await page.close();
      }
    }
    await context.close();
  }

  const dateContext=await browser.newContext({timezoneId:'America/New_York'});
  await serveExport(dateContext);
  const datePage=await dateContext.newPage();
  const future=new Date(); future.setFullYear(future.getFullYear()+1);future.setUTCHours(12,0,0,0);
  await datePage.clock.install({time:future});
  for(const route of ['/classroom-finder/','/book-a-tour/']){
    await datePage.goto(new URL(route,baseUrl).href,{waitUntil:'networkidle'});
    await datePage.getByLabel(/child.s birthdate/i).scrollIntoViewIfNeeded();
    await datePage.clock.runFor(1000);
    const expected=await datePage.evaluate(()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;});
    const birthLimit=await datePage.getByLabel(/child.s birthdate/i).getAttribute('max');
    check(`${route}: birthdate limit follows visitor date`,birthLimit===expected,{actual:birthLimit,expected});
    const startLimit=await datePage.getByLabel(/desired start date/i).getAttribute('min');
    check(`${route}: start date limit follows visitor date`,startLimit===expected,{actual:startLimit,expected});
  }
  await dateContext.close();

  // GET is used rather than HEAD because static hosts can reject HEAD for valid pages.
  const request = await browser.newContext();
  for (const href of [...links].sort()) {
    try {
      const response = staticDir ? { status: () => 200, ok: () => true } : await request.request.get(href, { timeout: 15000, maxRedirects: 10 });
      if(staticDir) await staticPath(href);
      const item = { url: href, status: response.status(), ok: response.ok() };
      results.links.push(item);
      if (!item.ok) recordFailure('internal link', `${href} returned ${item.status}`);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      results.links.push({ url: href, ok: false, error: message });
      recordFailure('internal link', `${href}: ${message}`);
    }
  }
  await request.close();
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  results.errors.push({ name: 'runner', message });
  recordFailure('runner', message);
} finally {
  await browser?.close();
  await fixture?.close();
  results.finishedAt = new Date().toISOString();
  results.failures = failures;
  results.ok = failures.length === 0;
  await writeFile(path.join(outputDir, 'axe.json'), JSON.stringify(axeResults, null, 2) + '\n');
  await writeFile(path.join(outputDir, 'results.json'), JSON.stringify(results, null, 2) + '\n');
  console.log(`QA ${results.ok ? 'passed' : 'failed'}: ${results.checks.length} checks, ${results.links.length} links, ${failures.length} failures.`);
}
if (failures.length) process.exitCode = 1;

async function audit(page, label) {
  const overflow = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    scrollWidth: document.documentElement.scrollWidth,
    offenders: [...document.querySelectorAll('body *')].filter((element) => {
      const rect = element.getBoundingClientRect();
      const style = getComputedStyle(element);
      return style.position !== 'fixed' && style.visibility !== 'hidden' && style.display !== 'none' && (rect.right > document.documentElement.clientWidth + 1 || rect.left < -1);
    }).slice(0, 10).map((element) => ({ tag: element.tagName, className: String(element.className).slice(0, 150) })),
  }));
  check(`${label}: no horizontal overflow`, overflow.scrollWidth <= overflow.viewport + 1, overflow);
  const scan = await new AxeBuilder({ page }).withTags(tags).analyze();
  axeResults.push({ name: label, url: page.url(), violations: scan.violations, incomplete: scan.incomplete });
  const severe = scan.violations.filter((violation) => ['serious', 'critical'].includes(violation.impact));
  check(`${label}: axe serious/critical`, severe.length === 0, { violations: severe.map(({ id, impact, nodes }) => ({ id, impact, nodes: nodes.length })) });
}

async function collectLinks(page) {
  const hrefs = await page.locator('a[href]').evaluateAll((anchors) => anchors.map((a) => a.href));
  for (const href of hrefs) {
    try {
      const url = new URL(href);
      if (url.origin !== baseUrl.origin || !['http:', 'https:'].includes(url.protocol)) continue;
      url.hash = '';
      links.add(url.href);
    } catch { /* Ignore invalid and non-HTTP URLs. */ }
  }
}

function dateOffset(years, days = 0) {
  const date = new Date();
  date.setFullYear(date.getFullYear() + years);
  date.setDate(date.getDate() + days);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function nextWeekdayInTwoWeeks() {
  const date = new Date();
  date.setDate(date.getDate() + 14);
  if (date.getDay() === 6) date.setDate(date.getDate() + 2);
  if (date.getDay() === 0) date.setDate(date.getDate() + 1);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

async function exerciseFinder(page, width) {
  const birth = page.getByLabel(/child.s birthdate/i);
  const start = page.getByLabel(/desired start date/i);
  await birth.fill(dateOffset(-3));
  await start.fill(dateOffset(0, 14));
  await page.getByRole('button', { name: /find their classroom/i }).click();
  await page.waitForTimeout(250);
  const status = page.getByRole('status');
  const resultText = (await status.count()) ? await status.first().innerText() : '';
  check(`finder-result-${width}: result visible`, !!resultText.trim(), { text: resultText.slice(0, 500) });
  await prepareScreenshot(page);
        await page.screenshot({type:"jpeg",quality:85, path: path.join(outputDir, 'screenshots', `finder-result-${width}.jpg`), fullPage: true });
  await audit(page, `finder-result-${width}`);
  await collectLinks(page);
}

async function setLabeled(page, label, value) {
  const field = page.getByLabel(label).first();
  const tag = await field.evaluate((el) => el.tagName.toLowerCase());
  if (tag === 'select') {
    const valueToSelect = await field.locator('option').evaluateAll((options) => options.find((o) => o.value && !o.disabled)?.value);
    if (!valueToSelect) throw new Error(`No selectable option for ${label}`);
    await field.selectOption(valueToSelect);
  } else {
    await field.fill(value);
  }
}

async function exerciseTour(page, width) {
  const birthdate = dateOffset(-3);
  await setLabeled(page, /parent name/i, 'Taylor Example');
  await setLabeled(page, /email address/i, 'taylor@example.com');
  await setLabeled(page, /phone number/i, '4125550123');
  await setLabeled(page, /child.s birthdate/i, birthdate);
  await setLabeled(page, /desired start date/i, dateOffset(0, 14));
  await setLabeled(page, /preferred center/i, '');
  await page.getByRole('button', { name: /^continue$/i }).click();
  await page.waitForTimeout(250);
  const step2 = page.getByLabel(/preferred tour date/i);
  check(`tour-step2-${width}: visible`, await step2.isVisible());
  await prepareScreenshot(page);
        await page.screenshot({type:"jpeg",quality:85, path: path.join(outputDir, 'screenshots', `tour-step2-${width}.jpg`), fullPage: true });
  await audit(page, `tour-step2-${width}`);
  await collectLinks(page);
  await setLabeled(page, /preferred tour date/i, nextWeekdayInTwoWeeks());
  await setLabeled(page, /time window/i, 'Morning');
  await page.getByRole('radio', { name: /^in person$/i }).check();
  await page.getByRole('checkbox', { name: /I am a parent or guardian/i }).check();
  // This is the local-only fallback. Never click the resulting mailto link.
  await page.getByRole('button', { name: /prepare my request/i }).click();
  const ready = page.getByText(/your request is ready to send/i);
  check(`tour-fallback-${width}: prepared state visible`, await ready.isVisible());
  const email = page.getByRole('link', { name: /send by email/i });
  const href = await email.getAttribute('href');
  let decoded = href || '';
  try { decoded = decodeURIComponent(decoded); } catch { /* Preserve the original for reporting. */ }
  check(`tour-fallback-${width}: email link`, !!href && href.startsWith('mailto:'), { hrefPresent: !!href });
  check(`tour-fallback-${width}: exact birthdate excluded`, !decoded.includes(birthdate), { birthdateExcluded: !decoded.includes(birthdate) });
  check(`tour-fallback-${width}: age group included`, /preschool/i.test(decoded));
  const text = await page.locator('body').innerText();
  check(`tour-fallback-${width}: no false confirmation`, !/\b(?:your (?:tour|request|information) (?:has been |was )?(?:successfully )?(?:submitted|scheduled|confirmed)|(?:booking|submission) (?:is |was )?(?:complete|confirmed))\b/i.test(text));
  await prepareScreenshot(page);
        await page.screenshot({type:"jpeg",quality:85, path: path.join(outputDir, 'screenshots', `tour-fallback-${width}.jpg`), fullPage: true });
  await audit(page, `tour-fallback-${width}`);
}

async function prepareScreenshot(page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    for (const img of document.images) img.loading = "eager";
    await Promise.all([...document.images].map(img => img.complete ? Promise.resolve() : new Promise(resolve => {img.onload = resolve; img.onerror = resolve;})));
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
    window.scrollTo(0,0);
  });
}
