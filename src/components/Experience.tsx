"use client";

import dynamic from "next/dynamic";
import { Hero } from "@/components/Hero";
import { Invite } from "@/components/Invite";
import { LivingQuote } from "@/components/LivingQuote";
import { Memories } from "@/components/Memories";
import { Nav } from "@/components/Nav";
import { Presence } from "@/components/Presence";
import { SectionMorph } from "@/components/SectionMorph";
import { Thoughts } from "@/components/Thoughts";
import type { Locale } from "@/content";
import { useLocale } from "@/hooks/useLocale";
import { SmoothScrollProvider } from "@/scroll/SmoothScroll";

const AmbientDepth = dynamic(
  () =>
    import("@/components/r3f/AmbientDepth").then((m) => m.AmbientDepth),
  { ssr: false, loading: () => null },
);

type Props = {
  locale: Locale;
};

/**
 * Client experience shell — personality journey + Lenis/GSAP/motion/R3F.
 * Locale is fixed by the route (`/` pl, `/en` en).
 */
export function Experience({ locale }: Props) {
  const { content } = useLocale(locale);

  return (
    <SmoothScrollProvider>
      <div className="app-root">
        <AmbientDepth />
        <Presence />
        <Nav content={content} />
        <SectionMorph />
        <main>
          <Hero content={content} />
          <Thoughts content={content} />
          <LivingQuote content={content} />
          <Memories content={content} />
          <Invite content={content} />
        </main>
      </div>
    </SmoothScrollProvider>
  );
}
