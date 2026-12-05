"use client";

import { Hero } from "@/components/Hero";
import { Invite } from "@/components/Invite";
import { LivingQuote } from "@/components/LivingQuote";
import { Nav } from "@/components/Nav";
import { Now } from "@/components/Now";
import { Rooms } from "@/components/Rooms";
import { Thoughts } from "@/components/Thoughts";
import type { Locale } from "@/content";
import { useLocale } from "@/hooks/useLocale";
import { SmoothScrollProvider } from "@/scroll/SmoothScroll";

type Props = {
  locale: Locale;
};

/**
 * Builder meeting shell — 9 beats.
 * Orbit / particles / constellation / morph removed.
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
          <Rooms content={content} />
          <Now content={content} />
          <Invite content={content} />
        </main>
      </div>
    </SmoothScrollProvider>
  );
}
