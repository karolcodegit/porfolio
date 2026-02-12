import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mail, MapPin, Send, Check, Loader2, PhoneCall } from "lucide-react";
import "../styles/contact.css";

gsap.registerPlugin(ScrollTrigger);

const Contact: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);

  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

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

      // Info animation
      gsap.fromTo(
        infoRef.current,
        { x: -40, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.6,
          ease: "expo.out",
          scrollTrigger: {
            trigger: infoRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );

      // Form fields stagger animation
      gsap.fromTo(
        ".form-field",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.1,
          ease: "expo.out",
          scrollTrigger: {
            trigger: formRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );

      // Submit button animation
      gsap.fromTo(
        ".form-submit",
        { scale: 0.9, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.6,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: formRef.current,
            start: "top 70%",
            toggleActions: "play none none none",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSubmitted(true);

    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormState({ name: "", email: "", message: "" });
    }, 3000);
  };

  return (
    <section id="contact" className="contact section" ref={sectionRef}>
      <div className="container">
        {/* Header */}
        <div className="contact-header" ref={headerRef}>
          <span className="section-label">Kontakt</span>
          <h2 className="contact-title">Porozmawiajmy</h2>
          <p className="contact-subtitle">
            Masz pomysł na projekt? Chętnie o nim porozmawiam.
          </p>
        </div>

        <div className="contact-grid">
          {/* Contact Info */}
          <div className="contact-info" ref={infoRef}>
            <div className="contact-info-item">
              <div className="contact-info-icon">
                <Mail size={24} />
              </div>
              <div className="contact-info-content">
                <span className="contact-info-label">Email</span>
                <a href="mailto:kontakt@karolznojkiewicz.pl" className="contact-info-value">
                  kontakt@karolznojkiewicz.pl
                </a>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-info-icon">
                <PhoneCall size={24} />
              </div>
              <div className="contact-info-content">
                <span className="contact-info-label">Telefon</span>
                <a href="tel:+48534814344" className="contact-info-value">
                  534814344
                </a>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-info-icon">
                <MapPin size={24} />
              </div>
              <div className="contact-info-content">
                <span className="contact-info-label">Lokalizacja</span>
                <span className="contact-info-value">Poznań, Polska</span>
                <span className="contact-info-value">Almere, Holandia</span>
              </div>
            </div>
            

            <div className="contact-decoration">
              <div className="contact-blob" />
            </div>
          </div>

          {/* Contact Form */}
          <form className="contact-form" ref={formRef} onSubmit={handleSubmit}>
            <div className="form-field">
              <label htmlFor="name" className="form-label">
                Imię i nazwisko
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formState.name}
                onChange={handleChange}
                required
                className="form-input"
                placeholder="Twoje imię"
              />
            </div>

            <div className="form-field">
              <label htmlFor="email" className="form-label">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formState.email}
                onChange={handleChange}
                required
                className="form-input"
                placeholder="twoj@email.pl"
              />
            </div>

            <div className="form-field">
              <label htmlFor="message" className="form-label">
                Wiadomość
              </label>
              <textarea
                id="message"
                name="message"
                value={formState.message}
                onChange={handleChange}
                required
                rows={5}
                className="form-textarea"
                placeholder="Opisz swój projekt..."
              />
            </div>

            <button
              type="submit"
              className={`form-submit btn btn-primary ${isSubmitting ? "submitting" : ""} ${
                isSubmitted ? "submitted" : ""
              }`}
              disabled={isSubmitting || isSubmitted}
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={18} className="spin" />
                  Wysyłanie...
                </>
              ) : isSubmitted ? (
                <>
                  <Check size={18} />
                  Wysłano!
                </>
              ) : (
                <>
                  Wyślij wiadomość
                  <Send size={18} />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
