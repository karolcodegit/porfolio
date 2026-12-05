"use client";

import { Hero } from "@/components/Hero";
import { Invite } from "@/components/Invite";
import { LivingQuote } from "@/components/LivingQuote";
import { Memories } from "@/components/Memories";
import { Nav } from "@/components/Nav";
import { Thoughts } from "@/components/Thoughts";
import type { Locale } from "@/content";
import { useLocale } from "@/hooks/useLocale";
import { SmoothScrollProvider } from "@/scroll/SmoothScroll";

type Props = {
  locale: Locale;
};

/**
 * Client experience shell — personality journey.
 * Decorative AmbientDepth / Presence / SectionMorph removed (UX audit).
 */
export function Experience({ locale }: Props) {
  const { content } = useLocale(locale);

  return (
    <SmoothScrollProvider>
      <div className="app-root">
        <Nav content={content} />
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
