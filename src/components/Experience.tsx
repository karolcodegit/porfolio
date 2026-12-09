"use client";

import { About } from "@/components/About";
import { Atmosphere } from "@/components/Atmosphere";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Invite } from "@/components/Invite";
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
 * Approved IA:
 * Hero → About → Selected Projects → My Thinking → Now → Contact → Footer
 */
export function Experience({ locale }: Props) {
  const { content } = useLocale(locale);

  return (
    <SmoothScrollProvider>
      <div className="app-root">
        <Atmosphere />
        <Nav content={content} />
        <main>
          <Hero content={content} />
          <About content={content} />
          <Rooms content={content} />
          <Thoughts content={content} />
          <Now content={content} />
          <Invite content={content} />
        </main>
        <Footer content={content} />
      </div>
    </SmoothScrollProvider>
  );
}
