"use client";
import NextLink from "next/link";
import type { ComponentProps } from "react";
// A static marketing site needs no speculative form/page downloads on first paint.
export default function Link(props:ComponentProps<typeof NextLink>){return <NextLink {...props} prefetch={false}/>;}
