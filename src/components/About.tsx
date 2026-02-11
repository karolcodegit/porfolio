import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Code2, Mountain, Lightbulb } from "lucide-react";
import { Karol_zdjecie} from '../images/karolznojkiewicz_photo.jpeg'
import "../styles/about.css";
import { StaticImage } from "gatsby-plugin-image";

gsap.registerPlugin(ScrollTrigger);

const About: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Image reveal animation
      gsap.fromTo(
        imageRef.current,
        { clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)", opacity: 0 },
        {
          clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
          opacity: 1,
          duration: 1.2,
          ease: "expo.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            toggleActions: "play none none none",
          },
        }
      );

      // Content animations
      gsap.fromTo(
        ".about-label",
        { x: -30, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.6,
          ease: "expo.out",
          scrollTrigger: {
            trigger: contentRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );

      gsap.fromTo(
        ".about-headline",
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "expo.out",
          scrollTrigger: {
            trigger: contentRef.current,
            start: "top 75%",
            toggleActions: "play none none none",
          },
        }
      );

      gsap.fromTo(
        ".about-paragraph",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: contentRef.current,
            start: "top 70%",
            toggleActions: "play none none none",
          },
        }
      );

      // Stats counter animation
      const statNumbers = document.querySelectorAll(".stat-number");
      statNumbers.forEach((stat) => {
        const target = parseInt(stat.getAttribute("data-target") || "0", 10);
        gsap.fromTo(
          stat,
          { innerText: 0, scale: 0.8, opacity: 0 },
          {
            innerText: target,
            scale: 1,
            opacity: 1,
            duration: 1.5,
            ease: "power2.out",
            snap: { innerText: 1 },
            scrollTrigger: {
              trigger: statsRef.current,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      });

      // Parallax effect on image
      gsap.to(imageRef.current?.querySelector("img"), {
        yPercent: -10,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" className="about section" ref={sectionRef}>
      <div className="container">
        <div className="about-grid">
          {/* Image */}
          <div className="about-image-wrapper" ref={imageRef}>
            <div className="about-image">
              {/* <img
                src={Karol_zdjecie}
                alt="Karol Znojkiewicz"
                loading="lazy"
              /> */}
              <StaticImage
                src="../images/karolznojkiewicz_photo.jpeg"
                alt="Karol Znojkiewicz"
                placeholder="blurred"
                loading="lazy"
              />
              <div className="about-image-frame" />
            </div>
            <div className="about-image-accent" />
          </div>

          {/* Content */}
          <div className="about-content" ref={contentRef}>
            <span className="section-label about-label">O mnie</span>
            <h2 className="about-headline">Pasja do kodu i natury</h2>

            <div className="about-text">
              <div className="about-item">
                <Code2 size={20} className="about-icon" />
                <p>
                  Jestem doświadczonym programistą z ponad{" "}
                  <strong>5-letnim stażem</strong> w tworzeniu stron internetowych.
                  Specjalizuję się w technologiach <strong>React</strong> i{" "}
                  <strong>Gatsby</strong>, tworząc dynamiczne i responsywne strony
                  internetowe, które są zarówno atrakcyjne, jak i funkcjonalne.
                </p>
              </div>

              <div className="about-item">
                <Mountain size={20} className="about-icon" />
                <p>
                  Kiedy nie siedzę przed komputerem, uwielbiam spędzać czas na świeżym
                  powietrzu – <strong>biegając</strong>, <strong>spacerując</strong> i{" "}
                  <strong>jeżdżąc na rowerze</strong>. Moja pasja do programowania jest
                  równie silna jak moja miłość do aktywności na świeżym powietrzu.
                </p>
              </div>

              <div className="about-item">
                <Lightbulb size={20} className="about-icon" />
                <p>
                  Wierzę, że ta <strong>równowaga</strong> między pracą a życiem prywatnym
                  pozwala mi na ciągłe doskonalenie moich umiejętności i utrzymanie
                  kreatywnego podejścia do rozwiązywania problemów.
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="about-stats" ref={statsRef}>
              <div className="stat-item">
                <span className="stat-number" data-target="5">
                  0
                </span>
                <span className="stat-suffix">+</span>
                <span className="stat-label">lat doświadczenia</span>
              </div>
              <div className="stat-item">
                <span className="stat-number" data-target="5">
                  0
                </span>
                <span className="stat-suffix">+</span>
                <span className="stat-label">zrealizowanych projektów</span>
              </div>
              <div className="stat-item">
                <span className="stat-number" data-target="100">
                  0
                </span>
                <span className="stat-suffix">%</span>
                <span className="stat-label">zaangażowania</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
