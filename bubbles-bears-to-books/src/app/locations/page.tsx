import { Breadcrumb, Eyebrow } from "@/components/sections";
import { LocationFinder } from "@/components/location-finder";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Our centers", "Find Bubbles, Bears to Books centers in Southpointe, Imperial and Canonsburg, Pennsylvania.", "/locations/");

export default function LocationsPage() {
  return <>
    <section className="page-hero"><div className="container"><Breadcrumb items={[{label:"Our centers"}]}/><Eyebrow>Good days, closer to home</Eyebrow><h1>Your neighborhood.<br/><em>Their little world.</em></h1><p className="lead">Explore our centers, find the one that fits your family, and come see the spaces for yourself.</p></div></section>
    <section className="section"><div className="container"><div className="section-heading"><div><Eyebrow>Find your Bubbles</Eyebrow><h2>Let’s find your place.</h2></div><p>Search by center, town or ZIP code, then explore each location for details and directions.</p></div><LocationFinder/></div></section>
  </>;
}
