import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Code2,
  Layers,
  FileType,
  FileCode,
  Palette,
  Server,
  GitBranch,
  Database,
  Globe,
  Cpu,
} from "lucide-react";
import "../styles/skills.css";

gsap.registerPlugin(ScrollTrigger);

interface Skill {
  name: string;
  icon: React.ReactNode;
  level: number;
  category: string;
}

const skills: Skill[] = [
  { name: "React", icon: <Code2 size={28} />, level: 95, category: "Frontend" },
  { name: "Gatsby", icon: <Globe size={28} />, level: 90, category: "Frontend" },
  // { name: "TypeScript", icon: <FileType size={28} />, level: 88, category: "Języki" },
  { name: "JavaScript", icon: <FileCode size={28} />, level: 95, category: "Języki" },
  { name: "HTML/CSS", icon: <Palette size={28} />, level: 95, category: "Frontend" },
  { name: "Tailwind CSS", icon: <Layers size={28} />, level: 85, category: "Frontend" },
  // { name: "Node.js", icon: <Server size={28} />, level: 75, category: "Backend" },
  { name: "Git", icon: <GitBranch size={28} />, level: 85, category: "Narzędzia" },
  { name: "GraphQL", icon: <Database size={28} />, level: 80, category: "Backend" },
  // { name: "Next.js", icon: <Cpu size={28} />, level: 82, category: "Frontend" },
];

const Skills: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        headerRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: "expo.out",
          scrollTrigger: {
            trigger: headerRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );

      // Skills cards stagger animation
      gsap.fromTo(
        ".skill-card",
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.5,
          stagger: {
            each: 0.05,
            from: "random",
          },
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );

      // Progress bars animation
      gsap.fromTo(
        ".skill-progress-fill",
        { width: "0%" },
        {
          width: (i, target) => target.getAttribute("data-width") + "%",
          duration: 1,
          stagger: 0.1,
          ease: "expo.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 70%",
            toggleActions: "play none none none",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="skills" className="skills section" ref={sectionRef}>
      <div className="container">
        {/* Header */}
        <div className="skills-header" ref={headerRef}>
          <span className="section-label">Umiejętności</span>
          <h2 className="skills-title">Technologie, których używam</h2>
          <p className="skills-subtitle">
            Narzędzia i technologie, z którymi pracuję na co dzień.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="skills-grid" ref={gridRef}>
          {skills.map((skill, index) => (
            <div key={skill.name} className="skill-card" style={{ animationDelay: `${index * 50}ms` }}>
              <div className="skill-icon">{skill.icon}</div>
              <div className="skill-info">
                <h3 className="skill-name">{skill.name}</h3>
                <span className="skill-category">{skill.category}</span>
              </div>
              <div className="skill-progress">
                <div
                  className="skill-progress-fill"
                  data-width={skill.level}
                  style={{ width: "0%" }}
                />
              </div>
              <span className="skill-level">{skill.level}%</span>
            </div>
          ))}
        </div>

        {/* Decorative Elements */}
        <div className="skills-decoration">
          <div className="skills-blob skills-blob-1" />
          <div className="skills-blob skills-blob-2" />
        </div>
      </div>
    </section>
  );
};

export default Skills;
