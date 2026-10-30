import Link from "@/components/link";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/sections";
export default function NotFound(){return <PageHero eyebrow="A little detour" title="This page wandered off." intro="Let’s get you back to the right little chapter."><Button asChild><Link href="/">Back to home</Link></Button></PageHero>;}
