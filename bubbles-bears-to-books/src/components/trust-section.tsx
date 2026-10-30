import Link from "@/components/link";
import { ShieldCheck, HeartHandshake, MessageCircle, ArrowUpRight } from "lucide-react";
import { site } from "@/lib/site";
import { Eyebrow } from "./sections";
export function TrustSection(){const icons=[ShieldCheck,HeartHandshake,MessageCircle];return <section className="section trust-section"><div className="container"><div className="centered-heading"><Eyebrow>The things that matter</Eyebrow><h2>Big care for<br/><em>your little world.</em></h2></div><div className="trust-grid">{site.trust.map((t,i)=>{const Icon=icons[i];return <article key={t.title}><span className="trust-icon"><Icon size={26} strokeWidth={1.4}/></span><h3>{t.title}</h3><p>{t.text}</p></article>;})}</div><div className="trust-links"><Link className="text-link" href="/safety/">Safety, licensing & Keystone STARS<ArrowUpRight size={15}/></Link><Link className="text-link" href="/about/">Get to know our team<ArrowUpRight size={15}/></Link></div></div></section>;}
