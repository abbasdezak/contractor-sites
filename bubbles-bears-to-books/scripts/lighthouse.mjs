import puppeteer from 'puppeteer-core';
import lighthouse, {desktopConfig} from 'lighthouse';
import {mkdir,writeFile} from 'node:fs/promises';
import {staticTestServer} from './static-test-server.mjs';
const fixture=await staticTestServer();
const executablePath=process.env.CHROME_EXECUTABLE_PATH||(process.env.USE_PACKAGED_CHROMIUM?await (await import('@sparticuz/chromium')).default.executablePath():undefined);
const browser=await puppeteer.launch({executablePath,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
const scores={};
try {
 await mkdir('qa',{recursive:true});
 for(const mode of ['mobile','desktop']){
  const page=await browser.newPage();
  const result=await lighthouse(fixture.url+'/',{output:['json','html'],logLevel:'error',onlyCategories:['performance','accessibility','best-practices','seo'],formFactor:mode,screenEmulation:mode==='desktop'?{mobile:false,width:1440,height:1000,deviceScaleFactor:1,disabled:false}:{mobile:true,width:390,height:844,deviceScaleFactor:1.75,disabled:false},throttlingMethod:'simulate'},mode==='desktop'?desktopConfig:undefined,page);
  for(let i=0;i<2;i++)await writeFile(`qa/lighthouse-${mode}.${i===0?'json':'html'}`,result.report[i]);
  scores[mode]=Object.fromEntries(Object.entries(result.lhr.categories).map(([name,value])=>[name,Math.round(value.score*100)]));
  console.log(mode,scores[mode]);
  const failing=Object.values(result.lhr.audits).filter(a=>a.score!==null&&a.score<1&&a.scoreDisplayMode!=='informative').map(a=>({id:a.id,title:a.title,score:a.score,description:a.displayValue}));
  await writeFile(`qa/lighthouse-${mode}-opportunities.json`,JSON.stringify(failing,null,2));
  await page.close();
 }
 await writeFile('qa/lighthouse-scores.json',JSON.stringify({scope:'Local static export on a temporary loopback HTTP fixture with gzip; Lighthouse simulated throttling. Cloudflare hosting is not measured.',scores},null,2));
} finally {await browser.close();await fixture.close();}
