"use client";
import { useState, useRef, useEffect } from "react";
import Link from "@/components/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X, ChevronDown, Phone, MapPin, CalendarDays } from "lucide-react";
import { Brand, StageArt } from "./brand";
import { Button } from "./ui/button";
import { site } from "@/lib/site";
import { stages } from "@/lib/programs";
import { locations, directions } from "@/lib/locations";
export function Header(){
 const [open,setOpen]=useState(false);const pathname=usePathname();const navRef=useRef<HTMLElement>(null);const toggleRef=useRef<HTMLButtonElement>(null);
 useEffect(()=>{if(open)navRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();},[open]);
 const current=locations.find(l=>pathname===`/locations/${l.slug}/`||pathname===`/locations/${l.slug}`);
 const callNumber=current?.phone||site.phone; const callHref=`tel:+1${callNumber.replace(/\D/g,"")}`;
 return <><div className="utility-bar"><div className="container"><span>A little wonder. A world of possibility.</span><a href={`tel:${site.tel}`}><Phone size={12} aria-hidden="true"/>Main office {site.phone}</a></div></div><header className="site-header"><div className="container header-inner"><Brand/><nav ref={navRef} aria-label="Main navigation" className={`main-nav ${open?"is-open":""}`} onKeyDown={e=>{if(e.key==="Escape"){setOpen(false);toggleRef.current?.focus();}}}>{site.nav.map(item=><div className="nav-item" key={item.href}><Link href={item.href} onClick={()=>setOpen(false)} aria-current={pathname.startsWith(item.href)?"page":undefined}>{item.label}{item.label==="Programs"&&<ChevronDown size={13} aria-hidden="true"/>}</Link>{item.label==="Programs"&&<div className="program-dropdown">{stages.map(s=><Link href={s.href} key={s.id} className={`dropdown-stage ${s.id}`} onClick={()=>setOpen(false)}><StageArt stage={s.id}/><span><strong>{s.name}</strong><small>{s.program}</small></span></Link>)}<Link href="/classroom-finder/" onClick={()=>setOpen(false)}>Find your child’s classroom <ArrowUpRight size={16}/></Link></div>}</div>)}<Link className="mobile-only nav-contact" href="/contact/" onClick={()=>setOpen(false)}>Contact us</Link></nav><Button asChild className="header-cta"><Link href="/book-a-tour/">Book a tour <ArrowUpRight size={16} aria-hidden="true"/></Link></Button><button ref={toggleRef} className="menu-toggle" aria-label={open?"Close navigation":"Open navigation"} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div></header><div className="mobile-cta" aria-label="Quick actions"><Link href={current?`/book-a-tour/?location=${current.slug}`:"/book-a-tour/"}><CalendarDays size={19} aria-hidden="true"/>Book a tour</Link><a href={callHref} aria-label={current?`Call ${current.name}`:"Call the main office"}><Phone size={18} aria-hidden="true"/>Call</a><a href={current?directions(current):"/locations/"} aria-label={current?`Directions to ${current.name}`:"Choose a center for directions"}><MapPin size={19} aria-hidden="true"/>Directions</a></div></>;
}
