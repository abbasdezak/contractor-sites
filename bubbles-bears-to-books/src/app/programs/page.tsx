import Link from "@/components/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Eyebrow, PageHero, ProgramLinks, StageCards, TourCta } from "@/components/sections";
import { pageMetadata } from "@/lib/metadata";
import { programsOverviewCopy as copy } from "@/lib/programs";

export const metadata = pageMetadata(
  "Programs",
  copy.metadataDescription,
  "/programs/",
);

export default function ProgramsPage() {
  return <>
    <PageHero eyebrow={copy.hero.eyebrow} title={copy.hero.title} intro={copy.hero.intro} />
    <section className="section"><div className="container">
      <div className="section-heading"><div><Eyebrow>{copy.stages.eyebrow}</Eyebrow><h2>{copy.stages.title}<br/><em>{copy.stages.emphasis}</em></h2></div><p>{copy.stages.intro}</p></div>
      <StageCards />
    </div></section>
    <section className="section"><div className="container">
      <div className="section-heading"><div><Eyebrow>{copy.ages.eyebrow}</Eyebrow><h2>{copy.ages.title}</h2></div><p>{copy.ages.intro}</p></div>
      <ProgramLinks />
    </div></section>
    <section className="section"><div className="container detail-panel">
      <Eyebrow>{copy.finder.eyebrow}</Eyebrow><h2>{copy.finder.title}</h2><p>{copy.finder.intro}</p>
      <Button asChild><Link href="/classroom-finder/">{copy.finder.action} <ArrowUpRight size={18} aria-hidden="true" /></Link></Button>
    </div></section>
    <TourCta />
  </>;
}
