import { PageHero } from "@/components/sections";
import { ClassroomFinder } from "@/components/classroom-finder";
import { pageMetadata } from "@/lib/metadata";
export const metadata=pageMetadata("Find your child’s classroom","Find an age-group suggestion based on your child’s birthdate and desired start date. Then explore programs and book a tour.","/classroom-finder/");
export default function ClassroomFinderPage(){return <><PageHero eyebrow="A little help finding their place" title="Where does their story begin?" intro="A couple of dates. A little guidance. Explore the Bubbles, Bears or Books stage that fits their age on the day you’d like to start."/><section className="section"><div className="container"><ClassroomFinder/></div></section></>;}
