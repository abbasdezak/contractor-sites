import Image from "@/components/client-image";
import Link from "@/components/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { StageArt } from "@/components/brand";
import { Breadcrumb, CheckList, Eyebrow, TourCta } from "@/components/sections";
import { Button } from "@/components/ui/button";
import { pageMetadata } from "@/lib/metadata";
import { getProgram, learningPillars, programPageCopy as copy, programs } from "@/lib/programs";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return programs.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const program = getProgram(slug);
  if (!program) return {};
  return pageMetadata(program.name, program.intro, `/programs/${program.slug}/`);
}

export default async function ProgramPage({ params }: Props) {
  const { slug } = await params;
  const program = getProgram(slug);
  if (!program) notFound();

  return <>
    <section className="detail-hero"><div className="container">
      <Breadcrumb items={[{ label: "Programs", href: "/programs/" }, { label: program.name }]} />
      <div className="detail-hero-grid"><div className={`detail-copy ${program.stage}`}>
        <StageArt stage={program.stage} /><Eyebrow>{program.name}</Eyebrow>
        <h1>{program.headline}</h1><p className="pill">{program.age}</p><p className="lead">{program.intro}</p>
        <Button asChild><Link href={`/book-a-tour/?program=${program.slug}`}>{copy.tourAction} <ArrowUpRight size={18} aria-hidden="true" /></Link></Button>
      </div><div className="detail-photo"><Image src={program.image} alt={copy.imageAlt} width={1200} height={800} priority sizes="(max-width: 767px) 100vw, 50vw" /></div></div>
    </div></section>

    <section className="section"><div className="container">
      <div className="section-heading"><div><Eyebrow>{copy.approach.eyebrow}</Eyebrow><h2>{copy.approach.title}<br/><em>{copy.approach.emphasis}</em></h2></div><p>{copy.approach.intro}</p></div>
      <div className="two-columns">{learningPillars.map((pillar) => <div className="detail-panel" key={pillar.title}><h3>{pillar.title}</h3><p>{pillar.text}</p></div>)}</div>
    </div></section>

    <section className="section"><div className="container two-columns">
      <div><Eyebrow>{copy.schedule.eyebrow}</Eyebrow><h2>{copy.schedule.title}</h2><p>{copy.schedule.intro}</p><p className="small-note"><strong>{copy.schedule.label}</strong> {copy.schedule.note}</p></div>
      <div className="timeline">{copy.schedule.questions.map((item, index) => <div key={item.label}><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{item.label}</h3><p>{item.question}</p></div></div>)}</div>
    </div></section>

    <section className="section"><div className="container two-columns">
      <div className="detail-panel"><Eyebrow>{copy.planning.eyebrow}</Eyebrow><h2>{copy.planning.title}</h2><p>{copy.planning.hoursLead} {site.hours}. {copy.planning.schedule}</p><p>{copy.planning.ratio}</p></div>
      <div className="detail-panel"><Eyebrow>{copy.packing.eyebrow}</Eyebrow><h2>{copy.packing.title}</h2><CheckList items={program.pack} /><p>{copy.packing.note}</p></div>
    </div></section>

    <section className="section"><div className="container two-columns"><div><Eyebrow>{copy.questions.eyebrow}</Eyebrow><h2>{copy.questions.title}<br/><em>{program.name.toLowerCase()}.</em></h2><p>{copy.questions.intro}</p><Button asChild><Link href={`/book-a-tour/?program=${program.slug}`}>{copy.questions.action} <ArrowUpRight size={18} aria-hidden="true" /></Link></Button></div><div className="detail-panel"><h3>{copy.questions.heading}</h3><CheckList items={program.ask} /></div></div></section>
    <TourCta />
  </>;
}
