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
    prelude: "Cztery pokoje z dowodami — nie siatką projektów.",
    items: [
      {
        id: "foundations",
        kind: "foundations",
        story:
          "To miejsce widzi niewiele osób.\n\nAle właśnie tutaj zaczyna się większość rzeczy,\nktóre później działają bez problemów.",
        visualAlt: "Panel CEEA — zrzut ekranu systemu",
        visualGap: "Zrzut panelu CEEA — w drodze (bez stockowych atrap).",
        achievement: "Panel CEEA — system operacyjny Uniwersytetu Otwartego.",
        impact:
          "Jeden spokojny punkt wejścia zamiast rozproszonych narzędzi wokół wydarzeń.",
        label: "CEEA · Foundations",
      },
      {
        id: "automation",
        kind: "automation",
        story:
          "Jeżeli uczestnik musi zastanawiać się,\njak dostać się do kursu,\n\nto znaczy, że system zawiódł.",
        visualAlt: "Automatyzacja dostępu — zrzut ekranu",
        visualGap: "Ekran automatyzacji / Bezpieczny dostęp — w drodze.",
        achievement: "Bezpieczny dostęp i Przestrzeń uczestnika.",
        impact:
          "Wejście i udział bez tarcia — złożoność zostaje po stronie systemu.",
        label: "Automation",
      },
      {
        id: "ai",
        kind: "ai",
        story:
          "Nie wdrażam AI po to,\nżeby mieć AI.\n\nWdrażam je wtedy,\ngdy naprawdę pomaga.",
        visualAlt: "Rozwiązanie AI w użyciu — zrzut ekranu",
        visualGap: "Ekran AI w praktyce — w drodze.",
        achievement: "Praktyczne rozwiązania AI wokół edukacji i procesów.",
        impact:
          "Mniej powtarzalnej pracy — więcej uwagi na to, co naprawdę wymaga człowieka.",
        label: "AI",
      },
      {
        id: "experiments",
        kind: "experiments",
        story:
          "Nie przywiązuję się do pomysłów.\n\nPrzywiązuję się do tego,\nczego mnie nauczyły.",
        visualAlt: "Bug Reporter — zrzut ekranu eksperymentu",
        visualGap: "Bug Reporter — zrzut ekranu w drodze.",
        achievement: "Bug Reporter i inne małe narzędzia testujące hipotezy.",
        impact:
          "Szybka pętla: zbuduj → zobacz → zostaw albo wyrzuć.",
        label: "Experiments",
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
    statement:
      "Jeśli budujesz coś ciekawego,\nmasz problem do rozwiązania\nalbo po prostu chcesz pogadać,\n\nnapisz.",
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
