import { Suspense } from "react";
import { TourForm } from "@/components/tour-form";
import { PageHero } from "@/components/sections";
import { pageMetadata } from "@/lib/metadata";
export const metadata=pageMetadata("Book a tour","Request a tour at Bubbles, Bears to Books in Southpointe, Imperial or Canonsburg. Meet the team, see the classrooms and ask your questions.","/book-a-tour/");
export default function TourPage(){return <><PageHero eyebrow="Your first little step" title="Come say hello." intro="Walk through the spaces. Meet the people. Picture their day. Tell us when you’d like to visit, and we’ll take it from there."/><section className="section"><div className="container"><Suspense fallback={<p>Loading your tour request…</p>}><TourForm/></Suspense></div></section></>;}
