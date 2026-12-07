import type { Content } from "./types";

export const pl: Content = {
  locale: "pl",
  seo: {
    title: "Karol Znojkiewicz — systemy, automatyzacja, AI",
    description:
      "Buduję systemy, automatyzacje i rozwiązania AI dla edukacji. Panele CEEA, dostęp, eksperymenty — Poznań i Almere.",
  },
  nav: {
    homeAria: "Karol — początek",
    thoughts: "Myśli",
    rooms: "Pokoje",
    invite: "Napisz",
    menu: "Menu",
    close: "Zamknij",
    langLabel: "EN",
    langAria: "Switch to English",
  },
  hero: {
    name: "Karol Znojkiewicz",
    sentence:
      "Buduję systemy, automatyzacje i rozwiązania AI dla edukacji.\n\nNajczęściej tam, gdzie ktoś mówi:\n'to da się zrobić lepiej'.",
    scroll: "Dalej",
    scrollAria: "Przewiń, aby poznać, jak myślę i co zbudowałem",
    portraitAlt: "Portret Karola Znojkiewicza",
  },
  thoughts: {
    anchor: "Myśli",
    items: [
      {
        id: "t1",
        text: "Najlepsza automatyzacja to ta, której nikt nie zauważa.",
      },
      {
        id: "t2",
        text: "Zanim dodam funkcję, pytam, skąd bierze się tarcie.",
      },
      {
        id: "t3",
        text: "Wolę nieudany eksperyment niż idealny slajd.",
      },
      {
        id: "t4",
        text: "Najpierw problem człowieka — potem technologia.",
      },
      {
        id: "t5",
        text: "Kiedy system działa dobrze,\nprzestajesz o nim myśleć.",
      },
    ],
  },
  thesis: {
    text: "Nie buduję technologii dla technologii. Buduję systemy, które pomagają ludziom skupić się na tym, co ważne.",
  },
  rooms: {
    anchor: "Pokoje",
    labels: {
      problem: "Problem",
      solution: "Rozwiązanie",
      result: "Efekt",
    },
    items: [
      {
        id: "ceea",
        kind: "ceea",
        product: "CEEA Platform",
        problem:
          "Wydarzenia, zapisy, dostęp i administracja żyły w rozproszonych narzędziach. Zespół tracił czas na przełączanie — nie było jednego systemu.",
        solution:
          "Zbudowałem CEEA Platform: panel operacyjny Uniwersytetu Otwartego — wydarzenia, dostęp i społeczność w jednym miejscu.",
        result:
          "Jeden spokojny punkt wejścia. Zespół prowadzi kolejne wydarzenie z jednego systemu zamiast gasić pożary w pięciu.",
        visualAlt: "CEEA Platform — podgląd produktu",
        visualGap: "Podgląd produktu w drodze",
        proofAlt: "CEEA Platform — dowód w użyciu",
        proofGap: "Dowód wizualny w drodze",
      },
      {
        id: "participant",
        kind: "participant",
        product: "Participant Space",
        problem:
          "Uczestnik musiał zgadywać, jak wejść na kurs — linki, hasła, tarcie zanim nauka w ogóle się zaczęła.",
        solution:
          "Zbudowałem Participant Space z zaufanym dostępem (magic-link / bezpieczne wejście), żeby dołączenie było oczywiste.",
        result:
          "Ludzie wchodzą i biorą udział bez myślenia o drzwiach. Złożoność zostaje po stronie systemu.",
        visualAlt: "Participant Space — podgląd produktu",
        visualGap: "Podgląd produktu w drodze",
        proofAlt: "Participant Space — dowód w użyciu",
        proofGap: "Dowód wizualny w drodze",
      },
      {
        id: "ai",
        kind: "ai",
        product: "AI Workflow",
        problem:
          "Powtarzalna praca wokół edukacji i procesów zjadała godziny, które powinny iść na ludzi i decyzje.",
        solution:
          "Zbudowałem AI Workflow — automatyzacje tam, gdzie realnie skracają drogę, nie tam, gdzie mają tylko wyglądać nowocześnie.",
        result:
          "Mniej kopiowania i ręcznej roboty. Ludzie zostawiają uwagę na ocenę i decyzje, nie na busywork.",
        visualAlt: "AI Workflow — podgląd produktu",
        visualGap: "Podgląd produktu w drodze",
        proofAlt: "AI Workflow — dowód w użyciu",
        proofGap: "Dowód wizualny w drodze",
      },
      {
        id: "bug",
        kind: "bug",
        product: "Bug Reporter",
        problem:
          "Feedback i błędy ginęły w czatach. Eksperymenty nie miały krótkiej pętli od sygnału do poprawki.",
        solution:
          "Zbudowałem Bug Reporter — małe narzędzie do szybkiego zbierania, wysyłania i uczenia się na realnych zgłoszeniach.",
        result:
          "Szybsza pętla: zbuduj → zobacz → zostaw albo wyrzuć. Pomysł zostaje tylko, jeśli się sprawdzi.",
        visualAlt: "Bug Reporter — podgląd produktu",
        visualGap: "Podgląd produktu w drodze",
        proofAlt: "Bug Reporter — dowód w użyciu",
        proofGap: "Dowód wizualny w drodze",
      },
    ],
  },
  now: {
    anchor: "Teraz",
    title: "Obecnie:",
    lead: "",
    notes: [
      {
        id: "n1",
        text: "→ upraszczam systemy CEEA",
      },
      {
        id: "n2",
        text: "→ sprawdzam, gdzie AI faktycznie oszczędza czas",
      },
      {
        id: "n3",
        text: "→ buduję kilka małych rzeczy,\nktóre być może urosną w coś większego",
      },
    ],
  },
  invite: {
    anchor: "Napisz",
    statement: "Masz pomysł,\nproblem\nalbo pytanie?\n\nNapisz.",
    lead: "Kilka szczerych zdań wystarczy. Odpowiem jak człowiek.",
    email: "karol@karolznojkiewicz.pl",
    phone: "+48 534 814 344",
    phoneHref: "tel:+48534814344",
    locations: "Poznań & Almere",
    nameLabel: "Imię",
    namePlaceholder: "Jak mam do Ciebie mówić?",
    emailLabel: "E-mail",
    emailPlaceholder: "twoj@email.pl",
    messageLabel: "Wiadomość",
    messagePlaceholder: "Nad czym pracujesz?",
    submit: "Wyślij do mnie",
    mailSubject: (name) => `Wiadomość od ${name}`,
    mailBody: (message, email) => `${message}\n\nE-mail zwrotny: ${email}`,
  },
  footer: {
    rights: `© ${new Date().getFullYear()} Karol Znojkiewicz`,
    top: "Wróć do początku ↑",
  },
};
