import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Github, Linkedin, Twitter } from "lucide-react";
import "../styles/footer.css";

gsap.registerPlugin(ScrollTrigger);

const Footer: React.FC = () => {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".footer-logo",
        { opacity: 0, scale: 0.8 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.6,
          ease: "expo.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 90%",
            toggleActions: "play none none none",
          },
        }
      );

      gsap.fromTo(
        ".footer-tagline",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );

      gsap.fromTo(
        ".footer-link",
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.4,
          stagger: 0.05,
          ease: "power2.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );

      gsap.fromTo(
        ".footer-social",
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.4,
          stagger: 0.1,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 75%",
            toggleActions: "play none none none",
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer" ref={footerRef}>
      {/* Watermark */}
      <div className="footer-watermark">KZ</div>

      <div className="container">
        <div className="footer-grid">
          {/* Logo & Tagline */}
          <div className="footer-brand">
            <a href="#hero" className="footer-logo" onClick={(e) => scrollToSection(e, "#hero")}>
              KZ
            </a>
            <p className="footer-tagline">Tworzę strony, które działają.</p>
          </div>

          {/* Quick Links */}
          <div className="footer-links">
            <h4 className="footer-heading">Szybkie linki</h4>
            <ul>
              <li>
                <a href="#hero" className="footer-link" onClick={(e) => scrollToSection(e, "#hero")}>
                  Strona główna
                </a>
              </li>
              <li>
                <a href="#about" className="footer-link" onClick={(e) => scrollToSection(e, "#about")}>
                  O mnie
                </a>
              </li>
              <li>
                <a href="#projects" className="footer-link" onClick={(e) => scrollToSection(e, "#projects")}>
                  Projekty
                </a>
              </li>
              <li>
                <a href="#contact" className="footer-link" onClick={(e) => scrollToSection(e, "#contact")}>
                  Kontakt
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div className="footer-socials">
            <h4 className="footer-heading">Social media</h4>
            <div className="footer-social-icons">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="footer-copyright">
          <p>
            &copy; {currentYear} Karol Znojkiewicz. Wszelkie prawa zastrzeżone.
          </p>
          <p className="footer-made-with">
            Zrobione z{" "}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="currentColor"
              stroke="none"
              className="heart"
            >
              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
            </svg>{" "}
            w Poznaniu
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
