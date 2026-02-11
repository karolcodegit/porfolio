import React, { useEffect, useRef } from "react";
import { ArrowDown } from "lucide-react";
import gsap from "gsap";
import "../styles/hero.css";
import { StaticImage } from "gatsby-plugin-image";

const Hero: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);
  const yellowBlobRef = useRef<HTMLDivElement>(null);
  const peachBlobRef = useRef<HTMLDivElement>(null);
  const patternRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Initial states
      gsap.set([yellowBlobRef.current, peachBlobRef.current], { scale: 0, opacity: 0 });
      gsap.set(patternRef.current, { opacity: 0, scale: 1.1 });
      gsap.set(".hero-headline-line", { y: 100, opacity: 0 });
      gsap.set(subheadlineRef.current, { opacity: 0, filter: "blur(20px)" });
      gsap.set(ctaRef.current, { scale: 0.8, opacity: 0 });

      // Entrance timeline
      const tl = gsap.timeline({ delay: 0.3 });

      tl.to(patternRef.current, {
        opacity: 1,
        scale: 1,
        duration: 1.2,
        ease: "expo.out",
      })
        .to(
          yellowBlobRef.current,
          {
            scale: 1,
            opacity: 1,
            rotation: 0,
            duration: 1,
            ease: "elastic.out(1, 0.5)",
          },
          "-=0.8"
        )
        .to(
          peachBlobRef.current,
          {
            scale: 1,
            opacity: 1,
            rotation: 0,
            duration: 1,
            ease: "elastic.out(1, 0.5)",
          },
          "-=0.7"
        )
        .to(
          ".hero-headline-line",
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: "expo.out",
          },
          "-=0.5"
        )
        .to(
          subheadlineRef.current,
          {
            opacity: 1,
            filter: "blur(0px)",
            duration: 0.6,
            ease: "power2.out",
          },
          "-=0.3"
        )
        .to(
          ctaRef.current,
          {
            scale: 1,
            opacity: 1,
            duration: 0.5,
            ease: "back.out(1.7)",
          },
          "-=0.2"
        );

      // Floating animation for blobs
      gsap.to(yellowBlobRef.current, {
        y: -20,
        x: 10,
        duration: 6,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });

      gsap.to(peachBlobRef.current, {
        y: -15,
        x: -10,
        duration: 8,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        delay: 2,
      });

      // Pattern drift
      gsap.to(patternRef.current, {
        backgroundPosition: "100px 100px",
        duration: 20,
        ease: "none",
        repeat: -1,
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const scrollToAbout = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const aboutSection = document.querySelector("#about");
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="hero" className="hero" ref={heroRef}>
      {/* Background Pattern */}
      <div className="hero-pattern" ref={patternRef} />

      {/* Decorative Blobs */}
      <div className="hero-blob hero-blob-yellow" ref={yellowBlobRef} />
      <div className="hero-blob hero-blob-peach" ref={peachBlobRef} />

      {/* Content */}
      <div className="hero-logo">
        <StaticImage
          src="../images/Logo.svg"
          alt="hero-logo"
          placeholder="blurred"
          loading="lazy"
        />
      </div>
      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-headline" ref={headlineRef}>
            <span className="hero-headline-line">Cześć!</span>
            <span className="hero-headline-line">Jestem Karol Znojkiewicz</span>
          </h1>

          <p className="hero-subheadline" ref={subheadlineRef}>
            Doświadczony programista specjalizujący się w{" "}
            <strong>React</strong> i <strong>Gatsby</strong>. Tworzę dynamiczne,
            responsywne strony internetowe, które łączą estetykę z funkcjonalnością.
          </p>

          <a href="#about" className="hero-cta btn btn-primary" ref={ctaRef} onClick={scrollToAbout}>
            Poznaj mnie lepiej
            <ArrowDown size={18} />
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="scroll-indicator">
        <div className="scroll-indicator-mouse">
          <div className="scroll-indicator-wheel" />
        </div>
        <span>Przewiń w dół</span>
      </div>
    </section>
  );
};

export default Hero;
