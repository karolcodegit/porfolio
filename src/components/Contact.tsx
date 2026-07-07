import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mail, MapPin, Send, Check, Loader2, PhoneCall } from "lucide-react";
import "../styles/contact.css";

gsap.registerPlugin(ScrollTrigger);

const CLOUD_FUNCTION_URL = 'https://contact-691805800212.europe-west1.run.app'; // Zmień na swój URL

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
  const [error, setError] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState("");

  // Generuj prosty token antyspamowy (timestamp + random)
  const generateToken = () => {
    return `${Date.now()}-${Math.random().toString(36).substring(2, 15)}`;
  };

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
    if (error) setError(null);
  };

  const handleHoneypotChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setHoneypot(e.target.value);
  };

  const validateForm = (): boolean => {
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      setError('Wypełnij wszystkie pola');
      return false;
    }

    if (formState.name.trim().length < 2) {
      setError('Imię jest za krótkie');
      return false;
    }

    if (formState.message.trim().length < 10) {
      setError('Wiadomość jest za krótka (min. 10 znaków)');
      return false;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formState.email)) {
      setError('Nieprawidłowy format adresu email');
      return false;
    }

    // Check blocked TLDs (client-side pre-check)
    const blockedTlds = ["ru", "xyz", "top", "click", "info", "online", "zip"];
    const domain = formState.email.split(".").pop()?.toLowerCase() || "";
    if (blockedTlds.includes(domain)) {
      setError('Ten adres email nie jest obsługiwany');
      return false;
    }

    return true;
  };


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Honeypot check - silent fail for bots
    if (honeypot) {
      console.log('Bot detected via honeypot');
      return;
    }

    if (!validateForm()) return;

    setIsSubmitting(true);
    setError(null);

    try {
      const token = generateToken();
      const timestamp = new Date().toLocaleString('pl-PL');

      // Przygotuj dane zgodnie z oczekiwaniami backendu
      const payload = {
        token,
        name: formState.name.trim(),
        email: formState.email.trim(),
        message: formState.message.trim(),
        toYou: {
          to: "pomoc@karolznojkiewicz.pl",
          subject: `📩 Nowa wiadomość od ${formState.name.trim()}`,
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e5e7eb; border-radius: 8px;">
              <h2 style="color: #111827; margin-bottom: 20px;">Nowa wiadomość z formularza kontaktowego</h2>
              
              <div style="background: #f3f4f6; padding: 15px; border-radius: 6px; margin-bottom: 20px;">
                <p style="margin: 0 0 10px 0;"><strong>Od:</strong> ${formState.name.trim()}</p>
                <p style="margin: 0 0 10px 0;"><strong>Email:</strong> <a href="mailto:${formState.email.trim()}">${formState.email.trim()}</a></p>
                <p style="margin: 0;"><strong>Data:</strong> ${timestamp}</p>
              </div>
              
              <div style="background: #ffffff; padding: 15px; border: 1px solid #e5e7eb; border-radius: 6px;">
                <p style="margin: 0 0 10px 0; font-weight: bold; color: #374151;">Wiadomość:</p>
                <p style="margin: 0; white-space: pre-wrap; color: #4b5563;">${formState.message.trim().replace(/\n/g, '<br>')}</p>
              </div>
              
              <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 20px 0;">
            </div>
          `
        },
        toUser: {
          to: formState.email.trim(),
          subject: "Potwierdzenie otrzymania wiadomości",
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e5e7eb; border-radius: 8px;">
              <h2 style="color: #111827; margin-bottom: 20px;">Dziękuję za kontakt!</h2>
              
              <p style="color: #4b5563; line-height: 1.6;">
                Cześć <strong>${formState.name.trim()}</strong>,
              </p>
              
              <p style="color: #4b5563; line-height: 1.6;">
                Otrzymałem Twoją wiadomość i odpowiem najszybciej jak to możliwe (zazwyczaj w ciągu 24 godzin).
              </p>
              
              <div style="background: #f3f4f6; padding: 15px; border-radius: 6px; margin: 20px 0;">
                <p style="margin: 0 0 10px 0; font-size: 12px; color: #6b7280; text-transform: uppercase; letter-spacing: 0.5px;">Twoja wiadomość:</p>
                <p style="margin: 0; color: #374151; font-style: italic; white-space: pre-wrap;">${formState.message.trim().replace(/\n/g, '<br>')}</p>
              </div>
              
              <p style="color: #4b5563; line-height: 1.6;">
                W razie pilnych spraw możesz skontaktować się bezpośrednio:<br>
                📧 <a href="mailto:pomoc@karolznojkiewicz.pl" style="color: #3b82f6;">pomoc@karolznojkiewicz.pl</a><br>
                📱 <a href="tel:+48534814344" style="color: #3b82f6;">534 814 344</a>
              </p>
              
              <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 20px 0;">
              <p style="font-size: 12px; color: #9ca3af; margin: 0;">
                Pozdrawiam,<br>
                <strong>Karol Znojkiewicz</strong><br>
                <a href="https://karolznojkiewicz.pl" style="color: #3b82f6;">karolznojkiewicz.pl</a>
              </p>
            </div>
          `
        }
      };

      const response = await fetch(CLOUD_FUNCTION_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: 'Unknown error' }));
        throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
      }

      setIsSubmitted(true);
      
      // Reset form after 3 seconds
      setTimeout(() => {
        setIsSubmitted(false);
        setFormState({ name: "", email: "", message: "" });
      }, 3000);

    } catch (err: any) {
      console.error('Submission error:', err);
      
      // Map specific backend errors to user-friendly messages
      const errorMsg = err.message || '';
      
      if (errorMsg.includes('Invalid token')) {
        setError('Błąd weryfikacji bezpieczeństwa. Odśwież stronę i spróbuj ponownie.');
      } else if (errorMsg.includes('Blocked email domain')) {
        setError('Ten dostawca email nie jest obsługiwany z powodu wysokiego ryzyka spamu.');
      } else if (errorMsg.includes('Invalid name')) {
        setError('Sprawdź poprawność wprowadzonego imienia.');
      } else if (errorMsg.includes('Invalid message content')) {
        setError('Wiadomość zawiera niedozwolone znaki.');
      } else if (errorMsg.includes('Invalid email')) {
        setError('Nieprawidłowy format adresu email.');
      } else {
        setError('Nie udało się wysłać wiadomości. Spróbuj ponownie za chwilę.');
      }
    } finally {
      setIsSubmitting(false);
    }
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
                <a href="mailto:pomoc@karolznojkiewicz.pl" className="contact-info-value">
                  pomoc@karolznojkiewicz.pl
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
                  +48 534814344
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
            

            
              <div className="contact-blob" />
  
          </div>

          {/* Contact Form */}
          <form className="contact-form" ref={formRef} onSubmit={handleSubmit}>
          <div className="honeypot-field" aria-hidden="true">
              <input
                type="text"
                name="website"
                value={honeypot}
                onChange={handleHoneypotChange}
                tabIndex={-1}
                autoComplete="off"
                placeholder="Leave this empty"
              />
            </div>

            {/* Error Message */}
            {error && (
              <div className="form-error">
                {error}
              </div>
            )}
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
                minLength={2}
                maxLength={100}
                className="form-input"
                placeholder="Twoje imię"
                disabled={isSubmitting || isSubmitted}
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
                maxLength={100}
                className="form-input"
                placeholder="twoj@email.pl"
                disabled={isSubmitting || isSubmitted}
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
                minLength={10}
                maxLength={2000}
                rows={5}
                className="form-textarea"
                placeholder="Opisz swój projekt..."
                disabled={isSubmitting || isSubmitted}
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
