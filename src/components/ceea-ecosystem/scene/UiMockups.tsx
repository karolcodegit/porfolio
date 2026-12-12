"use client";

import type { Locale } from "../../../content";

const copy = {
  pl: {
    courses: "Szkolenia",
    about: "O nas",
    contact: "Kontakt",
    portal: "Panel uczestnika",
    heroTitle: "Szkolenia medyczne,\nktóre porządkują praktykę.",
    heroLead: "Kursy z neurologii i medycyny praktycznej dla lekarzy i specjalistów.",
    browse: "Zobacz program",
    course1: "Neurologia w praktyce klinicznej",
    course1Meta: "14–15 marca · Warszawa",
    course2: "Interpretacja EEG krok po kroku",
    course2Meta: "Online · dostęp natychmiastowy",
    course3: "Szczyt CEEA 2026",
    course3Meta: "12 czerwca · Kraków",
    register: "Zarejestruj się",
    details: "Szczegóły",
    seats: "12 miejsc",
    price: "890 zł",
    free: "W cenie szkolenia",
    welcome: "Witaj, Anno",
    participantSub: "Twoje szkolenia i dokumenty w jednym miejscu",
    myCourses: "Moje kursy",
    materials: "Materiały",
    invoices: "Faktury",
    certificates: "Certyfikaty",
    inProgress: "W trakcie",
    lessonProgress: "Moduł 3 z 4 · 75%",
    download: "Pobierz",
    paid: "Opłacona",
    invoice: "Faktura FV/2026/03/14",
    adminTitle: "Pulpit organizatora",
    adminSub: "Rejestracje, płatności i dostęp do treści",
    registrations: "Rejestracje",
    revenue: "Wpłaty",
    pending: "Do obsługi",
    last14: "Ostatnie 14 dni",
    recent: "Ostatnie zgłoszenia",
    participant: "Uczestnik",
    course: "Szkolenie",
    status: "Status",
    confirmed: "Potwierdzony",
    awaiting: "Oczekuje na płatność",
    autoTitle: "Automatyzacja zapisu",
    auto1: "Płatność potwierdzona",
    auto2: "Konto i kurs aktywowane",
    auto3: "Mail z materiałami wysłany",
    justNow: "przed chwilą",
    certKicker: "CEEA · CERTYFIKAT UKOŃCZENIA",
    certName: "Anna Kowalska",
    certBody: "ukończyła szkolenie z zakresu",
    certCourse: "Neurologia w praktyce klinicznej",
    certDate: "Warszawa, 15 marca 2026 · 12 pkt edukacyjnych",
    aiBadge: "W BUDOWIE",
    aiTitle: "Asystent CEEA",
    aiQuestion: "Jakie materiały będą potrzebne przed jutrzejszym szkoleniem?",
    aiAnswer: "Wysyłam zestaw przed szkoleniem: program, lokalizację i pakiet PDF. Dostęp masz już w panelu.",
    aiInput: "Napisz pytanie o szkolenie…",
  },
  en: {
    courses: "Courses",
    about: "About",
    contact: "Contact",
    portal: "Participant portal",
    heroTitle: "Medical training\nthat organises practice.",
    heroLead: "Neurology and practical medicine courses for physicians and specialists.",
    browse: "View programme",
    course1: "Neurology in clinical practice",
    course1Meta: "14–15 March · Warsaw",
    course2: "EEG interpretation step by step",
    course2Meta: "Online · instant access",
    course3: "CEEA Summit 2026",
    course3Meta: "12 June · Kraków",
    register: "Register",
    details: "Details",
    seats: "12 seats",
    price: "€210",
    free: "Included in course",
    welcome: "Welcome, Anna",
    participantSub: "Your courses and documents in one place",
    myCourses: "My courses",
    materials: "Materials",
    invoices: "Invoices",
    certificates: "Certificates",
    inProgress: "In progress",
    lessonProgress: "Module 3 of 4 · 75%",
    download: "Download",
    paid: "Paid",
    invoice: "Invoice INV/2026/03/14",
    adminTitle: "Organiser dashboard",
    adminSub: "Registrations, payments and content access",
    registrations: "Registrations",
    revenue: "Revenue",
    pending: "To review",
    last14: "Last 14 days",
    recent: "Recent registrations",
    participant: "Participant",
    course: "Course",
    status: "Status",
    confirmed: "Confirmed",
    awaiting: "Awaiting payment",
    autoTitle: "Enrolment automation",
    auto1: "Payment confirmed",
    auto2: "Account and course activated",
    auto3: "Materials email sent",
    justNow: "just now",
    certKicker: "CEEA · CERTIFICATE OF COMPLETION",
    certName: "Anna Kowalska",
    certBody: "has completed the training course",
    certCourse: "Neurology in Clinical Practice",
    certDate: "Warsaw, 15 March 2026 · 12 CPD points",
    aiBadge: "IN PROGRESS",
    aiTitle: "CEEA Assistant",
    aiQuestion: "Which materials do I need before tomorrow’s course?",
    aiAnswer: "Sending the pre-course pack: agenda, venue and PDFs. You already have access in your portal.",
    aiInput: "Ask about a course…",
  },
} as const;

export function PublicSiteMockup({ locale }: { locale: Locale }) {
  const c = copy[locale];
  return (
    <div className="mock mock--browser">
      <div className="mock-browser-bar">
        <div className="mock-dots"><i /><i /><i /></div>
        <div className="mock-url">ceea.org.pl</div>
      </div>
      <div className="mock-site-nav">
        <strong>CEEA</strong>
        <div><span>{c.courses}</span><span>{c.about}</span><span>{c.contact}</span></div>
        <em>{c.portal} →</em>
      </div>
      <div className="mock-site-hero">
        <h3>{c.heroTitle.split("\n").map((l) => <span key={l}>{l}</span>)}</h3>
        <p>{c.heroLead}</p>
        <span className="mock-btn mock-btn--dark">{c.browse}</span>
      </div>
      <div className="mock-course-grid">
        <div className="mock-course mock-course--featured">
          <div className="mock-course-art" />
          <span className="mock-tag">{c.seats}</span>
          <strong>{c.course1}</strong>
          <small>{c.course1Meta}</small>
          <div><b>{c.price}</b><span className="mock-btn mock-btn--accent">{c.register}</span></div>
        </div>
        <div className="mock-course">
          <strong>{c.course2}</strong>
          <small>{c.course2Meta}</small>
          <div><b>{c.free}</b><span>{c.details} →</span></div>
        </div>
        <div className="mock-course">
          <strong>{c.course3}</strong>
          <small>{c.course3Meta}</small>
          <div><b>{c.price}</b><span>{c.details} →</span></div>
        </div>
      </div>
    </div>
  );
}

export function ParticipantMockup({ locale }: { locale: Locale }) {
  const c = copy[locale];
  return (
    <div className="mock mock--panel">
      <div className="mock-panel-top">
        <div><span className="mock-avatar">AK</span><div><strong>{c.welcome}</strong><small>{c.participantSub}</small></div></div>
        <b>CEEA</b>
      </div>
      <div className="mock-tabs">
        <span className="is-active">{c.myCourses}</span><span>{c.materials}</span><span>{c.invoices}</span><span>{c.certificates}</span>
      </div>
      <div className="mock-panel-body">
        <div className="mock-progress-card">
          <div><span className="mock-pill mock-pill--teal">{c.inProgress}</span><small>{c.lessonProgress}</small></div>
          <strong>{c.course1}</strong>
          <div className="mock-progress"><i /></div>
          <div className="mock-materials">
            <div><span>PDF</span><p>Program i materiały przed szkoleniem</p><button type="button" tabIndex={-1}>{c.download}</button></div>
            <div><span>PDF</span><p>Zestaw ćwiczeń — moduł 3</p><button type="button" tabIndex={-1}>{c.download}</button></div>
          </div>
        </div>
        <div className="mock-invoice-card">
          <span>✓</span>
          <div><strong>{c.invoice}</strong><small>{c.paid} · 890 zł</small></div>
          <b>{c.download} ↓</b>
        </div>
      </div>
    </div>
  );
}

export function AdminMockup({ locale }: { locale: Locale }) {
  const c = copy[locale];
  const bars = [42, 58, 36, 72, 54, 86, 64, 92, 70, 100, 82, 96];
  return (
    <div className="mock mock--panel mock--admin">
      <div className="mock-panel-top">
        <div><strong>{c.adminTitle}</strong><small>{c.adminSub}</small></div>
        <span className="mock-avatar mock-avatar--admin">KZ</span>
      </div>
      <div className="mock-kpis">
        <div><small>{c.registrations}</small><b>248</b><span>+18%</span></div>
        <div><small>{c.revenue}</small><b>36 400 zł</b><span>+24%</span></div>
        <div><small>{c.pending}</small><b>3</b><span className="is-warm">do sprawdzenia</span></div>
      </div>
      <div className="mock-chart">
        <div><strong>{c.last14}</strong><small>{c.registrations}</small></div>
        <div className="mock-bars">{bars.map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div>
      </div>
      <div className="mock-table">
        <div className="mock-tr mock-th"><span>{c.participant}</span><span>{c.course}</span><span>{c.status}</span></div>
        <div className="mock-tr"><span>Anna Kowalska</span><span>Neurologia w praktyce</span><span className="mock-pill mock-pill--teal">{c.confirmed}</span></div>
        <div className="mock-tr"><span>Marek Nowak</span><span>Interpretacja EEG</span><span className="mock-pill mock-pill--warm">{c.awaiting}</span></div>
      </div>
    </div>
  );
}

export function AutomationCard({ locale }: { locale: Locale }) {
  const c = copy[locale];
  return (
    <div className="mock mock--mini mock--automation">
      <div><span className="mock-pulse" /> <strong>{c.autoTitle}</strong></div>
      <ul>
        <li><i>✓</i><span>{c.auto1}</span><small>{c.justNow}</small></li>
        <li><i>✓</i><span>{c.auto2}</span><small>{c.justNow}</small></li>
        <li><i>✓</i><span>{c.auto3}</span><small>{c.justNow}</small></li>
      </ul>
    </div>
  );
}

export function CertificateMockup({ locale }: { locale: Locale }) {
  const c = copy[locale];
  return (
    <div className="mock mock--certificate">
      <div className="mock-cert-inner">
        <small>{c.certKicker}</small>
        <p>{c.certBody}</p>
        <strong>{c.certName}</strong>
        <h4>{c.certCourse}</h4>
        <div><span>{c.certDate}</span><i>KZ</i></div>
      </div>
    </div>
  );
}

export function AiMockup({ locale }: { locale: Locale }) {
  const c = copy[locale];
  return (
    <div className="mock mock--mini mock--ai">
      <div className="mock-ai-head"><span>✦</span><strong>{c.aiTitle}</strong><em>{c.aiBadge}</em></div>
      <div className="mock-chat">
        <p className="is-user">{c.aiQuestion}</p>
        <p className="is-bot">{c.aiAnswer}</p>
      </div>
      <div className="mock-chat-input"><span>{c.aiInput}</span><b>→</b></div>
    </div>
  );
}
