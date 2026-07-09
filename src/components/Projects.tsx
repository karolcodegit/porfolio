import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ExternalLink, ArrowUpRight } from "lucide-react";
import ceeaImage from '../images/ceeaPoznan.pl.jpeg'
import ceeaAdminImage from '../images/admin-logowanie.png'
import ceeaUserImage from '../images/uzytkownik-logowanie.jpeg'
import "../styles/projects.css";

gsap.registerPlugin(ScrollTrigger);

interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  link: string;
  featured: boolean;
}

const projects: Project[] = [
  {
    id: "ceea",
    title: "CEEA Poznań",
    description:
      "Strona internetowa ośrodka szkoleniowego w zakresie anestezjologii i intensywnej terapii. System zarządzania kursami, rejestracja uczestników, archiwum edycji.",
    image: ceeaImage,
    tags: ["Gatsby", "JavaScript", "CMS", "Airtable"],
    link: "https://ceea.org.pl/",
    featured: true,
  },
  // Panel admina
{
  id: "ceea-admin",
  title: "CEEA Panel Administratora",
  description:
    "Bezpieczny panel admina z logowaniem TOTP (Microsoft Authenticator). Zarządzanie kursami, materiałami, uczestnikami. Synchronizacja z Airtable.",
  image: ceeaAdminImage,
  tags: ["Node.js", "Express", "TOTP", "Supabase"],
  link: "https://panel.ceea.org.pl/ceea-poznan-admin",
  featured: false,
},

// Panel użytkownika
{
  id: "ceea-user",
  title: "CEEA Panel Uczestnika",
  description:
    "Panel dla uczestników kursów z dostępem do materiałów przez magic link. Logowanie bez hasła, lista kursów i materiałów edukacyjnych.",
  image: ceeaUserImage,
  tags: ["Node.js", "Express", "Magic Link", "Supabase", "EJS"],
  link: "https://panel.ceea.org.pl/",
  featured: false,
},
];

const Projects: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        headerRef.current,
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "expo.out",
          scrollTrigger: {
            trigger: headerRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );

      // Card 3D flip animation
      gsap.fromTo(
        cardRef.current,
        { rotateY: 30, opacity: 0, transformPerspective: 1500 },
        {
          rotateY: 0,
          opacity: 1,
          duration: 1,
          ease: "expo.out",
          scrollTrigger: {
            trigger: cardRef.current,
            start: "top 75%",
            toggleActions: "play none none none",
          },
        }
      );

      // Tags stagger animation
      gsap.fromTo(
        ".project-tag",
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.4,
          stagger: 0.08,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: cardRef.current,
            start: "top 70%",
            toggleActions: "play none none none",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="projects" className="projects section" ref={sectionRef}>
      <div className="container">
        {/* Header */}
        <div className="projects-header" ref={headerRef}>
          <span className="section-label">Projekty</span>
          <h2 className="projects-title">Moje realizacje</h2>
          <p className="projects-subtitle">
            Wybrane projekty, które pokazują moje umiejętności i doświadczenie.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {projects.map((project) => (
            <div
              key={project.id}
              className={`project-card ${project.featured ? "featured" : ""}`}
              ref={cardRef}
            >
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                <div className="project-image-wrapper">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="project-image"
                    loading="lazy"
                  />
                  <div className="project-overlay">
                    <div className="project-overlay-content">
                      <span className="project-view">
                        Zobacz projekt
                        <ExternalLink size={16} />
                      </span>
                    </div>
                  </div>
                </div>

                <div className="project-content">
                  <div className="project-header">
                    <h3 className="project-title">{project.title}</h3>
                    <ArrowUpRight size={24} className="project-arrow" />
                  </div>

                  <p className="project-description">{project.description}</p>

                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag} className="project-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </a>
            </div>
          ))}
        </div>

        {/* More Projects CTA */}
        <div className="projects-cta">
          <p>Więcej projektów wkrótce...</p>
        </div>
      </div>
    </section>
  );
};

export default Projects;
