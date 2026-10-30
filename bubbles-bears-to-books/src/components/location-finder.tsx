"use client";

import { useMemo, useState } from "react";
import Link from "@/components/link";
import { ArrowUpRight, MapPin, Search } from "lucide-react";
import { LocationCard } from "@/components/sections";
import { cranberry, locations } from "@/lib/locations";

export function LocationFinder() {
  const [query, setQuery] = useState("");
  const search = query.trim().toLowerCase();
  const matches = useMemo(() => locations.filter((location) => {
    const searchable = [location.name, location.area, location.street, location.city, location.zip, location.slug, location.slug === "southpointe" ? "south pointe" : ""].join(" ").toLowerCase();
    return !search || searchable.includes(search);
  }), [search]);
  const cranberryMatches = !search || `${cranberry.name} cranberry township ${cranberry.address} 16066`.toLowerCase().includes(search);

  return <div>
    <div className="finder-search form-field">
      <label htmlFor="center-search">Search by center, town or ZIP code</label>
      <div><Search aria-hidden="true" size={20}/><input id="center-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try Southpointe or 15317" autoComplete="off"/></div>
    </div>
    <p className="small-note" role="status" aria-live="polite">{matches.length + (cranberryMatches ? 1 : 0)} {matches.length + (cranberryMatches ? 1 : 0) === 1 ? "location" : "locations"} shown</p>
    {matches.length > 0 && <div className="location-grid">{matches.map((location) => <LocationCard key={location.slug} location={location}/>)}</div>}
    {cranberryMatches && <article className="detail-panel" style={{marginTop:"2rem"}}>
      <p className="eyebrow">A note for Cranberry families</p>
      <h3>Cranberry Township</h3>
      <p className="icon-line"><MapPin size={17} aria-hidden="true"/>{cranberry.address}</p>
      <p>Contact our main office for current opening status and availability.</p>
      <Link href="/locations/cranberry/" className="text-link">Explore Cranberry Township <ArrowUpRight size={16} aria-hidden="true"/></Link>
    </article>}
    {matches.length === 0 && !cranberryMatches && <div className="empty-state"><h3>No centers found for “{query}”</h3><p>Try another town, center name or ZIP code, or get in touch and we’ll help you find your way.</p><button type="button" className="text-link" onClick={() => setQuery("")}>Show all locations</button><p><Link href="/contact/" className="text-link">Contact us <ArrowUpRight size={16} aria-hidden="true"/></Link></p></div>}
  </div>;
}
