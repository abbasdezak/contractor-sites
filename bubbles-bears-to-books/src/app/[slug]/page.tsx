import type { Metadata } from "next";
import Image from "@/components/client-image";
import Link from "@/components/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { Assistance, CheckList, EnrollmentSteps, Eyebrow, PageHero, TourCta } from "@/components/sections";
import { FaqAccordion } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { faqs } from "@/lib/faqs";
import { locationAddress, locations } from "@/lib/locations";
import { pageMetadata } from "@/lib/metadata";
import { policyPages } from "@/lib/policies";
import { learningPillars } from "@/lib/programs";
import { site } from "@/lib/site";
import { informationCopy, informationMetadata } from "@/lib/pages";



type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return Object.keys(informationMetadata).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = informationMetadata[slug];
  return page ? pageMetadata(page.title, page.description, `/${slug}/`) : {};
}

function WhyUs() {
  return <>
    <PageHero eyebrow={informationCopy.whyUs.hero.eyebrow} title={informationCopy.whyUs.hero.title} intro={informationCopy.whyUs.hero.intro} />
    <section className="section"><div className="container two-columns">
      <div className="prose"><Eyebrow>{informationCopy.whyUs.learning.eyebrow}</Eyebrow><h2>{informationCopy.whyUs.learning.title}</h2><p>{informationCopy.whyUs.learning.intro}</p><p>{informationCopy.whyUs.learning.detail}</p><Link className="text-link" href="/programs/">Explore the age groups <ArrowUpRight size={17} aria-hidden="true" /></Link></div>
      <div className="detail-panel"><Image src="/images/southpointe-1.webp" alt={informationCopy.whyUs.learning.imageAlt} width={900} height={650} sizes="(max-width: 767px) 100vw, 50vw" /></div>
    </div></section>
    <section className="section"><div className="container"><div className="section-heading"><div><Eyebrow>{informationCopy.whyUs.values.eyebrow}</Eyebrow><h2>{informationCopy.whyUs.values.title}</h2></div><p>{informationCopy.whyUs.values.intro}</p></div><div className="contact-grid">{learningPillars.map((pillar) => <article className="resource-card" key={pillar.title}><h3>{pillar.title}</h3><p>{pillar.text}</p></article>)}</div></div></section>
    <TourCta />
  </>;
}

function About() {
  return <>
    <PageHero eyebrow={informationCopy.about.hero.eyebrow} title={informationCopy.about.hero.title} intro={informationCopy.about.hero.intro} />
    <section className="section"><div className="container two-columns"><div className="detail-panel"><Image src="/images/canonsburg-exterior.webp" alt={informationCopy.about.origin.imageAlt} width={900} height={650} sizes="(max-width: 767px) 100vw, 50vw" /></div><div className="prose"><Eyebrow>{informationCopy.about.origin.eyebrow}</Eyebrow><h2>{informationCopy.about.origin.title}</h2><p>{informationCopy.about.origin.story}</p><p>{informationCopy.about.origin.mission}</p><Link href="/locations/" className="text-link">Meet our centers <ArrowUpRight size={17} aria-hidden="true" /></Link></div></div></section>
    <section className="section"><div className="container two-columns"><div className="prose"><Eyebrow>{informationCopy.about.team.eyebrow}</Eyebrow><h2>{informationCopy.about.team.title}</h2><p>{informationCopy.about.team.intro}</p><Button asChild><Link href="/book-a-tour/">Request a tour <ArrowUpRight size={17} aria-hidden="true" /></Link></Button></div><div className="detail-panel"><Image src="/images/imperial-infant-room.webp" alt={informationCopy.about.team.imageAlt} width={900} height={650} sizes="(max-width: 767px) 100vw, 50vw" /></div></div></section>
    <TourCta />
  </>;
}

function ParentResources() {
  return <>
    <PageHero eyebrow={informationCopy.parents.hero.eyebrow} title={informationCopy.parents.hero.title} intro={informationCopy.parents.hero.intro} />
    <section className="section"><div className="container two-columns"><div className="prose"><Eyebrow>{informationCopy.parents.communication.eyebrow}</Eyebrow><h2>{informationCopy.parents.communication.title}</h2><p>{informationCopy.parents.communication.intro}</p><Link className="text-link" href="/contact/">Get in touch <ArrowUpRight size={17} aria-hidden="true" /></Link></div><div className="detail-panel"><Eyebrow>{informationCopy.parents.pack.eyebrow}</Eyebrow><h3>{informationCopy.parents.pack.title}</h3><p>{informationCopy.parents.pack.intro}</p><CheckList items={informationCopy.parents.pack.items} /><p className="small-note">{informationCopy.parents.pack.note}</p></div></div></section>
    <section className="section"><div className="container two-columns"><div className="detail-panel"><Image src="/images/canonsburg-2.webp" alt={informationCopy.parents.school.imageAlt} width={900} height={650} sizes="(max-width: 767px) 100vw, 50vw" /></div><div className="prose"><Eyebrow>{informationCopy.parents.school.eyebrow}</Eyebrow><h2>{informationCopy.parents.school.title}</h2><p>{informationCopy.parents.school.intro}</p><p>{informationCopy.parents.school.detail}</p><Link className="text-link" href="/faq/">Read family FAQs <ArrowUpRight size={17} aria-hidden="true" /></Link></div></div></section>
    <Assistance /><TourCta />
  </>;
}

function Faq() {
  return <>
    <PageHero eyebrow={informationCopy.faq.hero.eyebrow} title={informationCopy.faq.hero.title} intro={informationCopy.faq.hero.intro} />
    <section className="section"><div className="container two-columns"><div className="prose"><Eyebrow>{informationCopy.faq.help.eyebrow}</Eyebrow><h2>{informationCopy.faq.help.title}</h2><p>{informationCopy.faq.help.intro}</p><Link href="/contact/" className="text-link">Contact us <ArrowUpRight size={17} aria-hidden="true" /></Link></div><FaqAccordion items={faqs} /></div></section>
    <TourCta />
  </>;
}

function Contact() {
  return <>
    <PageHero eyebrow={informationCopy.contact.hero.eyebrow} title={informationCopy.contact.hero.title} intro={informationCopy.contact.hero.intro} />
    <section className="section"><div className="container two-columns"><div className="prose"><Eyebrow>{informationCopy.contact.details.eyebrow}</Eyebrow><h2>{informationCopy.contact.details.title}</h2><p>{informationCopy.contact.details.intro}</p><p><a href={`mailto:${site.email}`} className="text-link"><Mail size={18} aria-hidden="true" />{site.email}</a></p><p><a href={`tel:${site.tel}`} className="text-link"><Phone size={18} aria-hidden="true" />{site.phone}</a><br /><span className="small-note">{informationCopy.contact.details.phoneNote}</span></p><Button asChild><Link href="/book-a-tour/">Choose a center and request a tour <ArrowUpRight size={17} aria-hidden="true" /></Link></Button></div><div className="detail-panel"><Eyebrow>{informationCopy.contact.visit.eyebrow}</Eyebrow><h3>{informationCopy.contact.visit.title}</h3><p>{informationCopy.contact.visit.intro}</p><p className="small-note">{informationCopy.contact.visit.note}</p></div></div></section>
    <section className="section"><div className="container"><div className="section-heading"><div><Eyebrow>{informationCopy.contact.centers.eyebrow}</Eyebrow><h2>{informationCopy.contact.centers.title}</h2></div><Link href="/locations/" className="text-link">See all locations <ArrowUpRight size={17} aria-hidden="true" /></Link></div><div className="contact-grid">{locations.map((location) => <article className="resource-card" key={location.slug}><h3>{location.name}</h3><p>{locationAddress(location)}</p><Link className="text-link" href={`/locations/${location.slug}/`}>Explore this center <ArrowUpRight size={16} aria-hidden="true" /></Link></article>)}</div></div></section>
    <TourCta />
  </>;
}

function Tuition() {
  return <>
    <PageHero eyebrow={informationCopy.tuition.hero.eyebrow} title={informationCopy.tuition.hero.title} intro={informationCopy.tuition.hero.intro} />
    <section className="section"><div className="container two-columns"><div className="prose"><Eyebrow>{informationCopy.tuition.details.eyebrow}</Eyebrow><h2>{informationCopy.tuition.details.title}</h2><p>{informationCopy.tuition.details.intro}</p><p>{informationCopy.tuition.details.schedule}</p><p>Our guidelines list a one-time registration fee of ${site.fees.registration} per family, due upon placement and non-refundable, plus payment for {site.fees.advanceWeeks} weeks of service at registration. At Southpointe, families may choose a provided lunch for an additional ${site.fees.southpointeLunchPerDay} per day.</p><p>{informationCopy.tuition.details.variation}</p><Button asChild><Link href="/contact/">Ask about tuition <ArrowUpRight size={17} aria-hidden="true" /></Link></Button></div><div className="detail-panel"><h3>{informationCopy.tuition.questions.title}</h3><CheckList items={informationCopy.tuition.questions.items} /><p className="small-note">{informationCopy.tuition.questions.note}</p></div></div></section>
    <section className="section"><div className="container"><div className="section-heading"><div><Eyebrow>{informationCopy.tuition.steps.eyebrow}</Eyebrow><h2>{informationCopy.tuition.steps.title}</h2></div></div><EnrollmentSteps /></div></section>
    <Assistance /><TourCta />
  </>;
}

function Policy({ slug }: { slug: string }) {
  const policy = policyPages.find((page) => page.slug === slug);
  if (!policy) notFound();
  return <><PageHero eyebrow={policy.eyebrow} title={policy.title} intro={policy.intro} /><section className="section"><div className="container policy-content">{policy.sections.map((section) => <section key={section.title}><h2>{section.title}</h2>{section.text.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</section>)}<p><Link className="text-link" href="/contact/">Contact us with a question <ArrowUpRight size={17} aria-hidden="true" /></Link></p></div></section></>;
}

export default async function InformationPage({ params }: PageProps) {
  const { slug } = await params;
  switch (slug) {
    case "why-us": return <WhyUs />;
    case "about": return <About />;
    case "parent-resources": return <ParentResources />;
    case "faq": return <Faq />;
    case "contact": return <Contact />;
    case "tuition": return <Tuition />;
    case "privacy":
    case "accessibility":
    case "safety": return <Policy slug={slug} />;
    default: notFound();
  }
}
