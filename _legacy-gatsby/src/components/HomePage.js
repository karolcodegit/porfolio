import React from "react";
import Layout from "./Layout/Layout";
import Hero from "./Hero/Hero";
import Reveal from "./Reveal/Reveal";
import About from "./About/About";
import Projects from "./Projects/Projects";
import Stack from "./Stack/Stack";
import Contact from "./Contact/Contact";

export default function HomePage({ content }) {
  return (
    <Layout content={content}>
      <Hero content={content} />
      <Reveal content={content} />
      <About content={content} />
      <Projects content={content} />
      <Stack content={content} />
      <Contact content={content} />
    </Layout>
  );
}
