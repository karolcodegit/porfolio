import React from "react";
import type { HeadFC, PageProps } from "gatsby";
import Hero from "../components/Hero";
import About from "../components/About";
import Projects from "../components/Projects";
import Skills from "../components/Skills";
import Contact from "../components/Contact";

const IndexPage: React.FC<PageProps> = () => {
  return (
    <>
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Contact />
    </>
  );
};

export default IndexPage;

export const Head: HeadFC = () => (
  <>
    <title>Karol Znojkiewicz - Programista React & Gatsby</title>
    <meta
      name="description"
      content="Doświadczony programista specjalizujący się w React i Gatsby. Tworzę dynamiczne, responsywne strony internetowe."
    />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta charSet="utf-8" />
    <meta name="author" content="Karol Znojkiewicz" />
    <meta name="theme-color" content="#2d2d2d" />
    
    {/* Open Graph */}
    <meta property="og:title" content="Karol Znojkiewicz - Programista React & Gatsby" />
    <meta
      property="og:description"
      content="Doświadczony programista specjalizujący się w React i Gatsby. Tworzę dynamiczne, responsywne strony internetowe."
    />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="https://karolznojkiewicz.pl" />
    
    {/* Twitter */}
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Karol Znojkiewicz - Programista React & Gatsby" />
    <meta
      name="twitter:description"
      content="Doświadczony programista specjalizujący się w React i Gatsby. Tworzę dynamiczne, responsywne strony internetowe."
    />
  </>
);
