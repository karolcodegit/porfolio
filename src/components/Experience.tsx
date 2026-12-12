"use client";

import dynamic from "next/dynamic";
import { About } from "@/components/About";
import { CeeaChapter } from "@/components/CeeaChapter";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Invite } from "@/components/Invite";
import { Nav } from "@/components/Nav";
import { Now } from "@/components/Now";
import { Rooms } from "@/components/Rooms";
import type { Locale } from "@/content";
import { useLocale } from "@/hooks/useLocale";
import { SmoothScrollProvider } from "@/scroll/SmoothScroll";

/** Canvas atmosphere is client-only — never SSR an empty <canvas> into the hydrate tree. */
const Atmosphere = dynamic(
  () => import("@/components/Atmosphere").then((m) => m.Atmosphere),
  {
    ssr: false,
    loading: () => <div className="atmosphere" aria-hidden="true" />,
  },
);

type Props = {
  locale: Locale;
};

/**
 * Current reading order:
 * Hero → Selected Projects → About → Work Journal → Contact → Footer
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
          <CeeaChapter content={content} />
          <Rooms content={content} />
          <About content={content} />
          <Now content={content} />
          <Invite content={content} />
        </main>
        <Footer content={content} />
      </div>
    </SmoothScrollProvider>
  );
}
