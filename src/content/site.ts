import type { Locale } from "@/i18n/config";

type NavItem = {
  label: string;
  href: string;
};

type Service = {
  title: string;
  description: string;
  details: string[];
};

type Faq = {
  question: string;
  answer: string;
};

export type SiteContent = {
  meta: {
    title: string;
    description: string;
  };
  nav: NavItem[];
  common: {
    clinicName: string;
    appointment: string;
    phone: string;
    email: string;
    address: string;
    trustLine: string;
    language: string;
    required: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    stats: { value: string; label: string }[];
  };
  services: {
    eyebrow: string;
    title: string;
    lead: string;
    items: Service[];
  };
  about: {
    eyebrow: string;
    title: string;
    lead: string;
    points: string[];
  };
  conversion: {
    title: string;
    lead: string;
    items: string[];
    cta: string;
  };
  form: {
    title: string;
    lead: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    service: string;
    message: string;
    consent: string;
    submit: string;
    success: string;
    error: string;
    honeypot: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    lead: string;
    items: Faq[];
  };
  pages: {
    servicesTitle: string;
    aboutTitle: string;
    contactTitle: string;
    faqTitle: string;
  };
};

const serviceKeys = {
  pl: [
    "Stomatologia estetyczna",
    "Implantologia",
    "Ortodoncja cyfrowa",
    "Higienizacja premium",
    "Endodoncja pod mikroskopem",
  ],
  en: [
    "Aesthetic dentistry",
    "Implantology",
    "Digital orthodontics",
    "Premium hygiene",
    "Microscope endodontics",
  ],
  de: [
    "Aesthetische Zahnmedizin",
    "Implantologie",
    "Digitale Kieferorthopadie",
    "Premium-Prophylaxe",
    "Endodontie mit Mikroskop",
  ],
  ua: [
    "Естетична стоматологія",
    "Імплантологія",
    "Цифрова ортодонтія",
    "Преміальна гігієна",
    "Ендодонтія під мікроскопом",
  ],
  ru: [
    "Эстетическая стоматология",
    "Имплантология",
    "Цифровая ортодонтия",
    "Премиальная гигиена",
    "Эндодонтия под микроскопом",
  ],
} satisfies Record<Locale, string[]>;

export const siteContent: Record<Locale, SiteContent> = {
  pl: {
    meta: {
      title: "Nova Dentica Warszawa | Premium klinika stomatologiczna",
      description:
        "Nowoczesna klinika stomatologiczna w Warszawie: implanty, ortodoncja, stomatologia estetyczna i leczenie pod mikroskopem.",
    },
    nav: [
      { label: "Usługi", href: "/services" },
      { label: "O klinice", href: "/about" },
      { label: "Kontakt", href: "/contact" },
      { label: "FAQ", href: "/faq" },
    ],
    common: {
      clinicName: "Nova Dentica",
      appointment: "Umów wizytę",
      phone: "+48 22 418 88 64",
      email: "recepcja@novadentica.pl",
      address: "ul. Mokotowska 42, Warszawa",
      trustLine: "Opieka po polsku, angielsku, niemiecku, ukraińsku i rosyjsku.",
      language: "Język",
      required: "Pole wymagane",
    },
    hero: {
      eyebrow: "Premium dental clinic in Warsaw",
      title: "Spokojna, precyzyjna stomatologia w centrum Warszawy",
      lead:
        "Łączymy cyfrową diagnostykę, mikroskopową dokładność i dyskretną opiekę, aby leczenie było przewidywalne, komfortowe i estetyczne.",
      primaryCta: "Zarezerwuj konsultację",
      secondaryCta: "Poznaj usługi",
      stats: [
        { value: "5", label: "języków obsługi" },
        { value: "24h", label: "kontakt po wizycie" },
        { value: "3D", label: "planowanie leczenia" },
      ],
    },
    services: {
      eyebrow: "Usługi",
      title: "Kompleksowa stomatologia bez pośpiechu",
      lead:
        "Każdy plan leczenia zaczynamy od diagnostyki, rozmowy i jasnej sekwencji kroków.",
      items: [
        {
          title: "Stomatologia estetyczna",
          description:
            "Naturalne licówki, bonding i wybielanie dobierane do rysów twarzy, nie do trendu.",
          details: ["analiza uśmiechu", "mock-up", "delikatne preparacje"],
        },
        {
          title: "Implantologia",
          description:
            "Cyfrowo planowane odbudowy pojedynczych zębów i pełnych łuków z naciskiem na bezpieczeństwo.",
          details: ["CBCT", "szablony chirurgiczne", "opieka pozabiegowa"],
        },
        {
          title: "Ortodoncja cyfrowa",
          description:
            "Aparaty nakładkowe i stałe prowadzone w oparciu o skany oraz przewidywalne etapy leczenia.",
          details: ["skaner 3D", "plan etapów", "kontrole hybrydowe"],
        },
        {
          title: "Endodoncja pod mikroskopem",
          description:
            "Leczenie kanałowe z powiększeniem, koferdamem i dokumentacją przebiegu terapii.",
          details: ["mikroskop", "koferdam", "diagnostyka RTG"],
        },
      ],
    },
    about: {
      eyebrow: "O klinice",
      title: "Medyczna precyzja, hotelowy spokój",
      lead:
        "Nova Dentica powstała dla pacjentów, którzy oczekują jasnej komunikacji, dyskrecji i leczenia prowadzonego z troską o każdy detal.",
      points: [
        "Zespół lekarzy prowadzących leczenie interdyscyplinarne.",
        "Cyfrowa diagnostyka i dokumentacja planu leczenia.",
        "Transparentne koszty oraz spokojne tempo decyzji.",
      ],
    },
    conversion: {
      title: "Pierwsza konsultacja bez stresu",
      lead:
        "Przygotujemy wstępny plan, omówimy priorytety i zaproponujemy najbezpieczniejszą kolejność leczenia.",
      items: ["diagnostyka", "plan terapii", "kosztorys", "koordynator pacjenta"],
      cta: "Wyślij zapytanie",
    },
    form: {
      title: "Skontaktuj się z recepcją",
      lead: "Odpowiadamy zazwyczaj tego samego dnia roboczego.",
      firstName: "Imię",
      lastName: "Nazwisko",
      email: "E-mail",
      phone: "Telefon",
      service: "Wybrana usługa",
      message: "Wiadomość",
      consent:
        "Wyrażam zgodę na kontakt w celu obsługi zapytania. Wiem, że mogę wycofać zgodę w dowolnym momencie.",
      submit: "Wyślij zapytanie",
      success: "Dziękujemy. Twoje zgłoszenie zostało zapisane.",
      error: "Nie udało się wysłać formularza. Spróbuj ponownie lub zadzwoń do recepcji.",
      honeypot: "Firma",
    },
    faq: {
      eyebrow: "FAQ",
      title: "Najczęstsze pytania przed pierwszą wizytą",
      lead: "Krótko i konkretnie, aby łatwiej zaplanować konsultację.",
      items: [
        {
          question: "Czy mogę umówić konsultację w języku angielskim?",
          answer:
            "Tak. Obsługujemy pacjentów po polsku, angielsku, niemiecku, ukraińsku i rosyjsku.",
        },
        {
          question: "Czy od razu poznam koszt leczenia?",
          answer:
            "Po diagnostyce przygotowujemy plan z etapami i kosztorysem. Przy złożonych przypadkach koszt finalny potwierdzamy po analizie badań.",
        },
        {
          question: "Czy formularz trafia bezpośrednio do arkusza Google?",
          answer:
            "Nie. Zgłoszenie najpierw zapisujemy bezpiecznie w bazie Supabase, a dopiero później synchronizujemy je serwerowo z Google Sheets.",
        },
      ],
    },
    pages: {
      servicesTitle: "Usługi stomatologiczne",
      aboutTitle: "O klinice",
      contactTitle: "Kontakt",
      faqTitle: "FAQ",
    },
  },
  en: {
    meta: {
      title: "Nova Dentica Warsaw | Premium dental clinic",
      description:
        "Premium dental clinic in Warsaw for implants, orthodontics, aesthetic dentistry and microscope treatment.",
    },
    nav: [
      { label: "Services", href: "/services" },
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "FAQ", href: "/faq" },
    ],
    common: {
      clinicName: "Nova Dentica",
      appointment: "Book a visit",
      phone: "+48 22 418 88 64",
      email: "reception@novadentica.pl",
      address: "42 Mokotowska St., Warsaw",
      trustLine: "Care in Polish, English, German, Ukrainian and Russian.",
      language: "Language",
      required: "Required field",
    },
    hero: {
      eyebrow: "Premium dental clinic in Warsaw",
      title: "Calm, precise dentistry in central Warsaw",
      lead:
        "We combine digital diagnostics, microscope-level precision and discreet care to make treatment predictable, comfortable and aesthetic.",
      primaryCta: "Book a consultation",
      secondaryCta: "Explore services",
      stats: [
        { value: "5", label: "care languages" },
        { value: "24h", label: "post-visit contact" },
        { value: "3D", label: "treatment planning" },
      ],
    },
    services: {
      eyebrow: "Services",
      title: "Comprehensive dentistry without rush",
      lead: "Every treatment plan starts with diagnostics, conversation and a clear sequence of steps.",
      items: [
        {
          title: "Aesthetic dentistry",
          description: "Natural veneers, bonding and whitening matched to facial features.",
          details: ["smile analysis", "mock-up", "gentle preparations"],
        },
        {
          title: "Implantology",
          description: "Digitally planned restorations with a strong focus on safety.",
          details: ["CBCT", "surgical guides", "aftercare"],
        },
        {
          title: "Digital orthodontics",
          description: "Aligners and fixed appliances planned with scans and clear stages.",
          details: ["3D scanner", "stage plan", "hybrid checkups"],
        },
        {
          title: "Microscope endodontics",
          description: "Root canal treatment with magnification, rubber dam and documentation.",
          details: ["microscope", "rubber dam", "X-ray diagnostics"],
        },
      ],
    },
    about: {
      eyebrow: "About",
      title: "Medical precision, hotel-like calm",
      lead:
        "Nova Dentica is designed for patients who expect clear communication, discretion and detail-focused care.",
      points: [
        "Interdisciplinary treatment led by experienced clinicians.",
        "Digital diagnostics and documented treatment planning.",
        "Transparent costs and a calm decision process.",
      ],
    },
    conversion: {
      title: "A first consultation without stress",
      lead: "We prepare an initial plan, discuss priorities and recommend the safest treatment sequence.",
      items: ["diagnostics", "therapy plan", "estimate", "patient coordinator"],
      cta: "Send inquiry",
    },
    form: {
      title: "Contact reception",
      lead: "We usually reply on the same business day.",
      firstName: "First name",
      lastName: "Last name",
      email: "E-mail",
      phone: "Phone",
      service: "Selected service",
      message: "Message",
      consent: "I agree to be contacted regarding my inquiry and can withdraw consent at any time.",
      submit: "Send inquiry",
      success: "Thank you. Your request has been saved.",
      error: "The form could not be sent. Please try again or call reception.",
      honeypot: "Company",
    },
    faq: {
      eyebrow: "FAQ",
      title: "Before your first visit",
      lead: "Short answers to help plan a consultation.",
      items: [
        {
          question: "Can I book a consultation in English?",
          answer: "Yes. We support patients in Polish, English, German, Ukrainian and Russian.",
        },
        {
          question: "Will I know the treatment cost immediately?",
          answer: "After diagnostics we prepare a staged plan and estimate.",
        },
        {
          question: "Does the form write directly to Google Sheets?",
          answer: "No. The lead is saved in Supabase first and then synced server-side.",
        },
      ],
    },
    pages: {
      servicesTitle: "Dental services",
      aboutTitle: "About the clinic",
      contactTitle: "Contact",
      faqTitle: "FAQ",
    },
  },
  de: {
    meta: {
      title: "Nova Dentica Warschau | Premium-Zahnklinik",
      description:
        "Premium-Zahnklinik in Warschau fur Implantologie, Kieferorthopadie, asthetische Zahnmedizin und Mikroskopbehandlung.",
    },
    nav: [
      { label: "Leistungen", href: "/services" },
      { label: "Klinik", href: "/about" },
      { label: "Kontakt", href: "/contact" },
      { label: "FAQ", href: "/faq" },
    ],
    common: {
      clinicName: "Nova Dentica",
      appointment: "Termin buchen",
      phone: "+48 22 418 88 64",
      email: "rezeption@novadentica.pl",
      address: "Mokotowska 42, Warschau",
      trustLine: "Betreuung auf Polnisch, Englisch, Deutsch, Ukrainisch und Russisch.",
      language: "Sprache",
      required: "Pflichtfeld",
    },
    hero: {
      eyebrow: "Premium-Zahnklinik in Warschau",
      title: "Ruhige, prazise Zahnmedizin im Zentrum von Warschau",
      lead:
        "Digitale Diagnostik, mikroskopische Prazision und diskrete Betreuung fur planbare, komfortable und asthetische Behandlung.",
      primaryCta: "Beratung buchen",
      secondaryCta: "Leistungen ansehen",
      stats: [
        { value: "5", label: "Betreuungssprachen" },
        { value: "24h", label: "Kontakt nach dem Besuch" },
        { value: "3D", label: "Behandlungsplanung" },
      ],
    },
    services: {
      eyebrow: "Leistungen",
      title: "Umfassende Zahnmedizin ohne Eile",
      lead: "Jeder Plan beginnt mit Diagnostik, Gesprach und klaren Schritten.",
      items: [
        {
          title: "Aesthetische Zahnmedizin",
          description: "Natuerliche Veneers, Bonding und Bleaching passend zum Gesicht.",
          details: ["Lachelanalyse", "Mock-up", "schonende Praparation"],
        },
        {
          title: "Implantologie",
          description: "Digital geplante Rekonstruktionen mit Fokus auf Sicherheit.",
          details: ["CBCT", "chirurgische Schablonen", "Nachsorge"],
        },
        {
          title: "Digitale Kieferorthopadie",
          description: "Aligner und feste Apparaturen mit Scanplanung.",
          details: ["3D-Scanner", "Etappenplan", "hybride Kontrollen"],
        },
        {
          title: "Endodontie mit Mikroskop",
          description: "Wurzelkanalbehandlung mit Vergroesserung und Kofferdam.",
          details: ["Mikroskop", "Kofferdam", "Roentgendiagnostik"],
        },
      ],
    },
    about: {
      eyebrow: "Klinik",
      title: "Medizinische Prazision, ruhige Atmosphare",
      lead: "Nova Dentica richtet sich an Patientinnen und Patienten, die klare Kommunikation und diskrete Betreuung erwarten.",
      points: [
        "Interdisziplinare Behandlung durch erfahrene Aerzte.",
        "Digitale Diagnostik und dokumentierte Planung.",
        "Transparente Kosten und ruhige Entscheidungen.",
      ],
    },
    conversion: {
      title: "Erste Beratung ohne Stress",
      lead: "Wir besprechen Prioritaten und empfehlen eine sichere Reihenfolge der Behandlung.",
      items: ["Diagnostik", "Therapieplan", "Kostenschatzung", "Koordination"],
      cta: "Anfrage senden",
    },
    form: {
      title: "Kontakt zur Rezeption",
      lead: "Wir antworten meist am selben Werktag.",
      firstName: "Vorname",
      lastName: "Nachname",
      email: "E-Mail",
      phone: "Telefon",
      service: "Gewaehlte Leistung",
      message: "Nachricht",
      consent: "Ich stimme der Kontaktaufnahme zu meiner Anfrage zu.",
      submit: "Anfrage senden",
      success: "Danke. Ihre Anfrage wurde gespeichert.",
      error: "Das Formular konnte nicht gesendet werden. Bitte versuchen Sie es erneut.",
      honeypot: "Firma",
    },
    faq: {
      eyebrow: "FAQ",
      title: "Vor dem ersten Besuch",
      lead: "Kurze Antworten fur eine leichtere Planung.",
      items: [
        { question: "Kann ich eine Beratung auf Deutsch buchen?", answer: "Ja, Deutsch ist eine der Betreuungssprachen." },
        { question: "Wann erhalte ich die Kosten?", answer: "Nach der Diagnostik erhalten Sie einen Plan mit Etappen und Kostenschatzung." },
        { question: "Gehen Daten direkt zu Google Sheets?", answer: "Nein. Zuerst speichern wir den Lead in Supabase, dann erfolgt serverseitige Synchronisierung." },
      ],
    },
    pages: {
      servicesTitle: "Zahnmedizinische Leistungen",
      aboutTitle: "Uber die Klinik",
      contactTitle: "Kontakt",
      faqTitle: "FAQ",
    },
  },
  ua: {
    meta: {
      title: "Nova Dentica Варшава | Преміальна стоматологічна клініка",
      description:
        "Стоматологічна клініка у Варшаві: імпланти, ортодонтія, естетична стоматологія та лікування під мікроскопом.",
    },
    nav: [
      { label: "Послуги", href: "/services" },
      { label: "Про клініку", href: "/about" },
      { label: "Контакти", href: "/contact" },
      { label: "FAQ", href: "/faq" },
    ],
    common: {
      clinicName: "Nova Dentica",
      appointment: "Записатися",
      phone: "+48 22 418 88 64",
      email: "recepcja@novadentica.pl",
      address: "вул. Мокотовська 42, Варшава",
      trustLine: "Обслуговування польською, англійською, німецькою, українською та російською.",
      language: "Мова",
      required: "Обов'язкове поле",
    },
    hero: {
      eyebrow: "Преміальна стоматологічна клініка у Варшаві",
      title: "Спокійна і точна стоматологія в центрі Варшави",
      lead:
        "Ми поєднуємо цифрову діагностику, мікроскопічну точність і делікатний супровід для прогнозованого та комфортного лікування.",
      primaryCta: "Записатися на консультацію",
      secondaryCta: "Переглянути послуги",
      stats: [
        { value: "5", label: "мов обслуговування" },
        { value: "24h", label: "контакт після візиту" },
        { value: "3D", label: "планування лікування" },
      ],
    },
    services: {
      eyebrow: "Послуги",
      title: "Комплексна стоматологія без поспіху",
      lead: "Кожен план починається з діагностики, розмови та зрозумілих кроків.",
      items: [
        {
          title: "Естетична стоматологія",
          description: "Вініри, бондинг і відбілювання з природним результатом.",
          details: ["аналіз усмішки", "mock-up", "делікатна підготовка"],
        },
        {
          title: "Імплантологія",
          description: "Цифрове планування відновлення зубів з акцентом на безпеку.",
          details: ["CBCT", "хірургічні шаблони", "післяопераційний супровід"],
        },
        {
          title: "Цифрова ортодонтія",
          description: "Елайнери та брекети з планом лікування на основі сканів.",
          details: ["3D-сканер", "етапи лікування", "гібридні огляди"],
        },
        {
          title: "Ендодонтія під мікроскопом",
          description: "Лікування каналів із збільшенням, кофердамом і документацією.",
          details: ["мікроскоп", "кофердам", "рентген-діагностика"],
        },
      ],
    },
    about: {
      eyebrow: "Про клініку",
      title: "Медична точність і спокійна атмосфера",
      lead: "Nova Dentica створена для пацієнтів, яким важливі зрозуміла комунікація, приватність і увага до деталей.",
      points: [
        "Міждисциплінарне лікування досвідченою командою.",
        "Цифрова діагностика та документований план.",
        "Прозорі витрати і спокійний процес рішень.",
      ],
    },
    conversion: {
      title: "Перша консультація без стресу",
      lead: "Ми підготуємо попередній план, обговоримо пріоритети і безпечну послідовність лікування.",
      items: ["діагностика", "план терапії", "кошторис", "координатор"],
      cta: "Надіслати запит",
    },
    form: {
      title: "Зв'язатися з рецепцією",
      lead: "Зазвичай відповідаємо в той самий робочий день.",
      firstName: "Ім'я",
      lastName: "Прізвище",
      email: "E-mail",
      phone: "Телефон",
      service: "Обрана послуга",
      message: "Повідомлення",
      consent: "Я погоджуюся на контакт щодо мого запиту.",
      submit: "Надіслати запит",
      success: "Дякуємо. Ваш запит збережено.",
      error: "Не вдалося надіслати форму. Спробуйте ще раз або зателефонуйте.",
      honeypot: "Компанія",
    },
    faq: {
      eyebrow: "FAQ",
      title: "Перед першим візитом",
      lead: "Короткі відповіді для зручного планування консультації.",
      items: [
        { question: "Чи можна записатися українською?", answer: "Так, ми обслуговуємо пацієнтів українською мовою." },
        { question: "Коли я дізнаюся вартість?", answer: "Після діагностики ми підготуємо план з етапами та кошторисом." },
        { question: "Форма надсилає дані напряму в Google Sheets?", answer: "Ні. Спочатку запит зберігається в Supabase, потім синхронізується на сервері." },
      ],
    },
    pages: {
      servicesTitle: "Стоматологічні послуги",
      aboutTitle: "Про клініку",
      contactTitle: "Контакти",
      faqTitle: "FAQ",
    },
  },
  ru: {
    meta: {
      title: "Nova Dentica Варшава | Премиальная стоматологическая клиника",
      description:
        "Стоматологическая клиника в Варшаве: имплантация, ортодонтия, эстетическая стоматология и лечение под микроскопом.",
    },
    nav: [
      { label: "Услуги", href: "/services" },
      { label: "О клинике", href: "/about" },
      { label: "Контакты", href: "/contact" },
      { label: "FAQ", href: "/faq" },
    ],
    common: {
      clinicName: "Nova Dentica",
      appointment: "Записаться",
      phone: "+48 22 418 88 64",
      email: "recepcja@novadentica.pl",
      address: "ул. Мокотовская 42, Варшава",
      trustLine: "Обслуживание на польском, английском, немецком, украинском и русском.",
      language: "Язык",
      required: "Обязательное поле",
    },
    hero: {
      eyebrow: "Премиальная стоматологическая клиника в Варшаве",
      title: "Спокойная и точная стоматология в центре Варшавы",
      lead:
        "Мы объединяем цифровую диагностику, микроскопическую точность и деликатное сопровождение для прогнозируемого и комфортного лечения.",
      primaryCta: "Записаться на консультацию",
      secondaryCta: "Посмотреть услуги",
      stats: [
        { value: "5", label: "языков обслуживания" },
        { value: "24h", label: "контакт после визита" },
        { value: "3D", label: "планирование лечения" },
      ],
    },
    services: {
      eyebrow: "Услуги",
      title: "Комплексная стоматология без спешки",
      lead: "Каждый план начинается с диагностики, разговора и понятной последовательности шагов.",
      items: [
        {
          title: "Эстетическая стоматология",
          description: "Виниры, бондинг и отбеливание с естественным результатом.",
          details: ["анализ улыбки", "mock-up", "деликатная подготовка"],
        },
        {
          title: "Имплантология",
          description: "Цифровое планирование восстановления зубов с акцентом на безопасность.",
          details: ["CBCT", "хирургические шаблоны", "послеоперационный уход"],
        },
        {
          title: "Цифровая ортодонтия",
          description: "Элайнеры и брекеты с планом лечения на основе сканов.",
          details: ["3D-сканер", "этапы лечения", "гибридные осмотры"],
        },
        {
          title: "Эндодонтия под микроскопом",
          description: "Лечение каналов с увеличением, коффердамом и документацией.",
          details: ["микроскоп", "коффердам", "рентген-диагностика"],
        },
      ],
    },
    about: {
      eyebrow: "О клинике",
      title: "Медицинская точность и спокойная атмосфера",
      lead: "Nova Dentica создана для пациентов, которым важны ясная коммуникация, приватность и внимание к деталям.",
      points: [
        "Междисциплинарное лечение опытной командой.",
        "Цифровая диагностика и документированный план.",
        "Прозрачные расходы и спокойный процесс принятия решений.",
      ],
    },
    conversion: {
      title: "Первая консультация без стресса",
      lead: "Мы подготовим предварительный план, обсудим приоритеты и безопасную последовательность лечения.",
      items: ["диагностика", "план терапии", "смета", "координатор"],
      cta: "Отправить запрос",
    },
    form: {
      title: "Связаться с рецепцией",
      lead: "Обычно отвечаем в тот же рабочий день.",
      firstName: "Имя",
      lastName: "Фамилия",
      email: "E-mail",
      phone: "Телефон",
      service: "Выбранная услуга",
      message: "Сообщение",
      consent: "Я согласен на контакт по моему запросу.",
      submit: "Отправить запрос",
      success: "Спасибо. Ваша заявка сохранена.",
      error: "Не удалось отправить форму. Попробуйте еще раз или позвоните.",
      honeypot: "Компания",
    },
    faq: {
      eyebrow: "FAQ",
      title: "Перед первым визитом",
      lead: "Короткие ответы, чтобы проще запланировать консультацию.",
      items: [
        { question: "Можно ли записаться на русском?", answer: "Да, русский входит в языки обслуживания пациентов." },
        { question: "Когда я узнаю стоимость?", answer: "После диагностики мы подготовим план с этапами и сметой." },
        { question: "Форма отправляет данные напрямую в Google Sheets?", answer: "Нет. Сначала заявка сохраняется в Supabase, затем синхронизируется на сервере." },
      ],
    },
    pages: {
      servicesTitle: "Стоматологические услуги",
      aboutTitle: "О клинике",
      contactTitle: "Контакты",
      faqTitle: "FAQ",
    },
  },
};

export function getContent(locale: Locale) {
  return siteContent[locale];
}

export function getServiceOptions(locale: Locale) {
  return serviceKeys[locale];
}
