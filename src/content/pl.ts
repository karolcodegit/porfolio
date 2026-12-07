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
    items: [
      {
        id: "ceea",
        kind: "ceea",
        product: "CEEA Platform",
        outcome:
          "Jeden spokojny punkt wejścia zamiast rozproszonych narzędzi wokół wydarzeń.",
        story:
          "To miejsce widzi niewiele osób.\n\nAle właśnie tutaj zaczyna się większość rzeczy,\nktóre później działają bez problemów.",
        visualAlt: "CEEA Platform — podgląd produktu",
        visualGap: "Podgląd produktu w drodze",
      },
      {
        id: "participant",
        kind: "participant",
        product: "Participant Space",
        outcome:
          "Wejście i udział bez tarcia — złożoność zostaje po stronie systemu.",
        story:
          "Jeżeli uczestnik musi zastanawiać się,\njak dostać się do kursu,\n\nto znaczy, że system zawiódł.",
        visualAlt: "Participant Space — podgląd produktu",
        visualGap: "Podgląd produktu w drodze",
      },
      {
        id: "ai",
        kind: "ai",
        product: "AI Workflow",
        outcome:
          "Mniej powtarzalnej pracy — więcej uwagi na to, co naprawdę wymaga człowieka.",
        story:
          "Nie wdrażam AI po to,\nżeby mieć AI.\n\nWdrażam je wtedy,\ngdy naprawdę pomaga.",
        visualAlt: "AI Workflow — podgląd produktu",
        visualGap: "Podgląd produktu w drodze",
      },
      {
        id: "bug",
        kind: "bug",
        product: "Bug Reporter",
        outcome: "Szybka pętla: zbuduj → zobacz → zostaw albo wyrzuć.",
        story:
          "Nie przywiązuję się do pomysłów.\n\nPrzywiązuję się do tego,\nczego mnie nauczyły.",
        visualAlt: "Bug Reporter — podgląd produktu",
        visualGap: "Podgląd produktu w drodze",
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
