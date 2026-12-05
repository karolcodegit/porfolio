import { Contact } from "./components/Contact";
import { Hero } from "./components/Hero";
import { Journey } from "./components/Journey";
import { Nav } from "./components/Nav";
import { Projects } from "./components/Projects";
import { SectionMorph } from "./components/SectionMorph";
import { Story } from "./components/Story";
import { useLocale } from "./hooks/useLocale";
import { SmoothScrollProvider } from "./scroll/SmoothScroll";

export default function App() {
  const { content, toggleLocale } = useLocale();

  return (
    <SmoothScrollProvider>
      <div className="app-root">
        <Nav content={content} onToggleLocale={toggleLocale} />
        <SectionMorph />
        <main>
          <Hero content={content} />
          <Story content={content} />
          <Journey content={content} />
          <Projects content={content} />
          <Contact content={content} />
        </main>
      </div>
    </SmoothScrollProvider>
  );
}
