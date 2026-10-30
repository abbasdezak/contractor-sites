import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { site } from "@/lib/site";
export const metadata: Metadata = { metadataBase:new URL(site.url),title:{default:"Little moments. Big possibilities. | Bubbles, Bears to Books",template:"%s | Bubbles, Bears to Books"},description:site.description,alternates:{canonical:site.url+"/"},icons:{icon:"/favicon.svg"},openGraph:{siteName:site.name,type:"website",locale:"en_US",images:[{url:"/images/og-cover.jpg",width:1200,height:630}]},twitter:{card:"summary_large_image"}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><head><link rel="preload" href="/fonts/dm-sans.woff2" as="font" type="font/woff2" crossOrigin="anonymous"/><link rel="preload" href="/fonts/fraunces.woff2" as="font" type="font/woff2" crossOrigin="anonymous"/></head><body><a className="skip-link" href="#main">Skip to content</a><Header/><main id="main">{children}</main><Footer/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"Organization",name:site.legalName,url:site.url,email:site.email,telephone:site.tel,logo:`${site.url}/images/logo.png`})}}/></body></html>;}
