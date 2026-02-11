import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import "../styles/navigation.css";

const Navigation: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Glassmorphism effect after 50px scroll
      setIsScrolled(currentScrollY > 50);
      
      // Hide/show navigation based on scroll direction
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const navLinks = [
    { href: "#hero", label: "Strona główna" },
    { href: "#about", label: "O mnie" },
    { href: "#projects", label: "Projekty" },
    { href: "#skills", label: "Umiejętności" },
    { href: "#contact", label: "Kontakt" },
  ];

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav className={`navigation ${isScrolled ? "scrolled" : ""} ${isVisible ? "visible" : "hidden"}`}>
        <div className="navigation-container">
          <a href="#hero" className="navigation-logo" onClick={(e) => scrollToSection(e, "#hero")}>
            KZ
          </a>

          {/* Desktop Navigation */}
          <ul className="navigation-links">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={(e) => scrollToSection(e, link.href)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Mobile Menu Button */}
          <button
            className="mobile-menu-button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? "Zamknij menu" : "Otwórz menu"}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${isMobileMenuOpen ? "open" : ""}`}>
        <div className="mobile-menu-backdrop" onClick={() => setIsMobileMenuOpen(false)} />
        <div className="mobile-menu-content">
          <ul>
            {navLinks.map((link, index) => (
              <li key={link.href} style={{ animationDelay: `${index * 50}ms` }}>
                <a href={link.href} onClick={(e) => scrollToSection(e, link.href)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
};

export default Navigation;
