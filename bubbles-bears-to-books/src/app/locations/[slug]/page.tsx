import type { Metadata } from "next";
import Image from "@/components/client-image";
import Link from "@/components/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Clock3, Mail, MapPin, Phone } from "lucide-react";
import { Breadcrumb, CheckList, Eyebrow, ProgramLinks, TourCta } from "@/components/sections";
import { Button } from "@/components/ui/button";
import { FaqAccordion } from "@/components/ui/accordion";
import { ParentFeedback } from "@/components/parent-feedback";
import { faqs } from "@/lib/faqs";
import { cranberry, directions, getLocation, locationAddress, locations } from "@/lib/locations";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export function generateStaticParams() { return [...locations.map(({slug}) => ({slug})), {slug:"cranberry"}]; }
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata> {
  const {slug} = await params;
  const location = getLocation(slug);
  if (slug === "cranberry") return pageMetadata("Cranberry Township", "Get in touch for current information about Bubbles, Bears to Books in Cranberry Township.", "/locations/cranberry/");
  if (!location) return {};
  return pageMetadata(`${location.name} center`, `Explore the Bubbles, Bears to Books ${location.name} center, see its classrooms and plan a visit.`, `/locations/${location.slug}/`);
}

export default async function LocationPage({params}:{params:Promise<{slug:string}>}) {
  const {slug} = await params;
  if (slug === "cranberry") return <CranberryPage/>;
  const location = getLocation(slug);
  if (!location) notFound();
  const phoneLabel = location.phone ? `${location.phoneNote} · ${location.phone}` : `Main office · ${site.phone}`;
  const phoneHref = `tel:${location.phone ? `+1${location.phone.replace(/\D/g, "")}` : site.tel}`;
  const locationUrl = new URL(`/locations/${location.slug}/`, site.url).toString();
  const structuredData = {
    "@context": "https://schema.org",
    "@type": ["ChildCare", "Preschool"],
    "@id": `${locationUrl}#center`,
    name: `${site.name} — ${location.name}`,
    url: locationUrl,
    parentOrganization: { "@type": "Organization", "@id": `${site.url}/#organization`, name: site.legalName, url: site.url },
    address: { "@type": "PostalAddress", streetAddress: location.street, addressLocality: location.city, addressRegion: "PA", postalCode: location.zip, addressCountry: "US" },
    openingHoursSpecification: { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "06:30", closes: "18:00" },
    email: location.email,
    ...(location.phone ? { telephone: location.phone } : { contactPoint: { "@type": "ContactPoint", contactType: "main office", telephone: site.tel } }),
  };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structuredData).replace(/</g, "\\u003c")}}/>
    <section className="detail-hero"><div className="container"><Breadcrumb items={[{label:"Our centers",href:"/locations/"},{label:location.name}]}/><div className="detail-hero-grid"><div className="detail-copy"><Eyebrow>{location.area}</Eyebrow><h1>A little world in <em>{location.name}.</em></h1><p className="lead">{location.intro}</p><Button asChild><Link href={`/book-a-tour/?location=${location.slug}`}>Book a tour <ArrowUpRight size={18} aria-hidden="true"/></Link></Button></div><div className="detail-photo"><Image src={location.image} alt={`The exterior of Bubbles, Bears to Books ${location.name}`} width={1600} height={941} priority sizes="(max-width: 767px) 100vw, 50vw"/></div></div></div></section>
    <section className="section"><div className="container details-grid"><div><Eyebrow>All the helpful details</Eyebrow><h2>Find us. Come say hello.</h2><p>Every family’s questions are a little different. Get in touch to talk about availability, tuition and the right classroom for your child.</p></div><div className="detail-panel"><h3>{location.name}</h3><p className="icon-line"><MapPin size={19} aria-hidden="true"/>{locationAddress(location)}</p><p className="icon-line"><Clock3 size={19} aria-hidden="true"/>{site.hours}</p><p className="icon-line"><Phone size={19} aria-hidden="true"/><a href={phoneHref}>{phoneLabel}</a></p><p className="icon-line"><Mail size={19} aria-hidden="true"/><a href={`mailto:${location.email}`}>{location.email}</a></p><p>For children from 6 weeks through school age. Ask about current placement and availability.</p>{!location.phone && <p className="small-note">{location.phoneNote}</p>}<a href={directions(location)} target="_blank" rel="noreferrer" className="text-link">Get directions <ArrowUpRight size={16} aria-hidden="true"/></a></div></div></section>
    <section className="section"><div className="container two-columns"><div className="detail-photo"><Image src={location.interior} alt={`A classroom at Bubbles, Bears to Books ${location.name}`} width={1400} height={1000} sizes="(max-width: 767px) 100vw, 50vw"/></div><div><Eyebrow>A peek inside</Eyebrow><h2>Made for little discoveries.</h2><p>Our spaces offer room to learn, play and connect. Come see how the center feels for your family.</p><CheckList items={location.highlights}/></div></div></section>
    <section className="section"><div className="container"><div className="section-heading"><div><Eyebrow>Growing together</Eyebrow><h2>A place for every<br/><em>little chapter.</em></h2></div><p>Explore our published age groups, then ask the center about the best fit and current availability.</p></div><ProgramLinks/></div></section>
    <section className="section"><div className="container two-columns"><div><Eyebrow>People make the place</Eyebrow><h2>Meet the people who make their day.</h2><p>Our experienced, skilled staff are here to provide care and learning for your child. Come see the classroom, bring your questions and get to know our team on a tour.</p><Link href={`/book-a-tour/?location=${location.slug}`} className="text-link">Plan a visit <ArrowUpRight size={16} aria-hidden="true"/></Link></div><div className="detail-panel"><h3>Bring your questions</h3><CheckList items={["What does a typical day look like?","How do you communicate with families?","What are the current tuition and availability?","What should we know about meals and transitions?"]}/><p className="small-note">You can also review a provider’s certification and inspection information through Pennsylvania’s official search.</p><a className="text-link" href="https://www.findchildcare.pa.gov/" target="_blank" rel="noreferrer">Search Pennsylvania providers <ArrowUpRight size={16} aria-hidden="true"/></a></div></div></section>
    <section className="section"><div className="container faq-grid"><div><Eyebrow>A little more to know</Eyebrow><h2>Questions about<br/><em>getting started?</em></h2><p>Here are a few things families often want to know.</p><Link href="/faq/" className="text-link">See all FAQs <ArrowUpRight size={16} aria-hidden="true"/></Link></div><FaqAccordion items={faqs.slice(0,4)}/></div></section>
    <ParentFeedback location={location.slug}/>
    <TourCta location={location.slug}/>
  </>;
}

function CranberryPage() {
  const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(cranberry.address)}`;
  const locationUrl = new URL("/locations/cranberry/", site.url).toString();
  const structuredData = {
    "@context": "https://schema.org", "@type": ["ChildCare", "Preschool"], "@id": `${locationUrl}#center`,
    name: `${site.name} — ${cranberry.name}`, url: locationUrl,
    parentOrganization: { "@type": "Organization", "@id": `${site.url}/#organization`, name: site.legalName, url: site.url },
    address: { "@type": "PostalAddress", streetAddress: "223 Commerce Park Drive", addressLocality: "Cranberry Township", addressRegion: "PA", postalCode: "16066", addressCountry: "US" },
    openingHoursSpecification: { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "06:30", closes: "18:00" },
    email: site.email, contactPoint: { "@type": "ContactPoint", contactType: "main office", telephone: site.tel },
  };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structuredData).replace(/</g, "\\u003c")}}/>
    <section className="detail-hero"><div className="container"><Breadcrumb items={[{label:"Our centers",href:"/locations/"},{label:cranberry.name}]}/><div className="detail-hero-grid"><div className="detail-copy"><Eyebrow>For Cranberry families</Eyebrow><h1>Hello, <em>Cranberry Township.</em></h1><p className="lead">Interested in Bubbles in Cranberry? We’d love to hear from you. Contact our main office for the latest on opening status and availability.</p><Button asChild><a href={`mailto:${site.email}?subject=${encodeURIComponent("Cranberry Township inquiry")}`}>Ask about Cranberry <ArrowUpRight size={18} aria-hidden="true"/></a></Button></div><div className="detail-panel"><h2>Let’s keep in touch.</h2><p className="icon-line"><MapPin size={19} aria-hidden="true"/>{cranberry.address}</p><p className="icon-line"><Phone size={19} aria-hidden="true"/><a href={`tel:${site.tel}`}>Main office · {site.phone}</a></p><p className="icon-line"><Mail size={19} aria-hidden="true"/><a href={`mailto:${site.email}`}>{site.email}</a></p><p className="small-note">Please contact us to confirm opening status, programs, hours and availability before visiting.</p><a href={map} target="_blank" rel="noreferrer" className="text-link">View address on map <ArrowUpRight size={16} aria-hidden="true"/></a></div></div></div></section>
    <section className="section"><div className="container"><h2>Looking for care now?</h2><p>Explore our other centers and find a convenient place to start.</p><Button asChild variant="outline"><Link href="/locations/">See all centers <ArrowUpRight size={17} aria-hidden="true"/></Link></Button></div></section>
  </>;
}
