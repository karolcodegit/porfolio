import { Hero } from "./components/Hero";
import { Invite } from "./components/Invite";
import { LivingQuote } from "./components/LivingQuote";
import { Memories } from "./components/Memories";
import { Nav } from "./components/Nav";
import { Presence } from "./components/Presence";
import { SectionMorph } from "./components/SectionMorph";
import { Thoughts } from "./components/Thoughts";
import { useLocale } from "./hooks/useLocale";
import { SmoothScrollProvider } from "./scroll/SmoothScroll";

export default function App() {
  const { content, toggleLocale } = useLocale();

  return (
    <SmoothScrollProvider>
      <div className="app-root">
        <Presence />
        <Nav content={content} onToggleLocale={toggleLocale} />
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
