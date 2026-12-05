import { Contact } from "./components/Contact";
import { Hero } from "./components/Hero";
import { Journey } from "./components/Journey";
import { Nav } from "./components/Nav";
import { Projects } from "./components/Projects";
import { Story } from "./components/Story";
import { useLocale } from "./hooks/useLocale";

export default function App() {
  const { content, toggleLocale } = useLocale();

  return (
    <div className="app-root">
      <Nav content={content} onToggleLocale={toggleLocale} />
      <main>
        <Hero content={content} />
        <Story content={content} />
        <Journey content={content} />
        <Projects content={content} />
        <Contact content={content} />
      </main>
    </div>
  );
}
