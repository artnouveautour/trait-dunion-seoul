// 외국어판(영어·불어·스페인어) 문구. 한국어판은 기존 페이지 그대로.
export const LANGS = ['en', 'fr', 'es'] as const;
export type Lang = (typeof LANGS)[number];
// 통역·여행 상품을 파는 언어. 스페인어판은 소개 글(가이드)만 둔다.
export const SERVICE_LANGS: readonly Lang[] = ['en', 'fr'];
export const hasServices = (l: Lang) => SERVICE_LANGS.includes(l);

export const LANG_LABEL: Record<Lang | 'ko', string> = {
  ko: '한국어',
  en: 'English',
  fr: 'Français',
  es: 'Español',
};

export const OG_LOCALE: Record<Lang, string> = { en: 'en_US', fr: 'fr_FR', es: 'es_ES' };

type Item = { q: string; a: string };

export type IntlText = {
  nav: { home: string; korea: string; medical: string; guides: string; contact: string; quote: string };
  footer: { tagline: string; services: string; info: string; credit: string };
  home: {
    title: string;
    description: string;
    eyebrow: string;
    h1a: string;
    h1b: string;
    lede: string;
    ctaPrimary: string;
    ctaGhost: string;
    servicesTitle: string;
    servicesIntro: string;
    aboutEyebrow: string;
    aboutTitle: string;
    about: string[];
    guidesTitle: string;
    guidesIntro: string;
    guidesCta: string;
  };
  korea: {
    title: string;
    description: string;
    card: { name: string; sub: string; desc: string; features: string[] };
    forWhom: string; forWhomList: string[];
    included: string; includedList: string[];
    notIncluded: string; notIncludedList: string[];
    how: string; howList: string[];
    note: string;
  };
  medical: {
    title: string;
    description: string;
    card: { name: string; sub: string; desc: string; features: string[] };
    whatWeDo: string; whatWeDoList: string[];
    whatWeDont: string; whatWeDontList: string[];
    before: string; beforeList: string[];
    note: string;
    areasTitle: string;
    areas: { img: string; credit: string; title: string; body: string; points: string[] }[];
    journeyTitle: string;
    journey: { when: string; title: string; text: string }[];
  };
  paris?: { name: string; sub: string; desc: string; features: string[]; price: string };
  quote: string; // "Sur devis"
  more: string;  // "En savoir plus"
  ask: string;   // "Demander un devis"
  faqTitle: string;
  faq: Item[];
  contact: {
    eyebrow: string; title: string; intro: string;
    name: string; email: string; people: string; service: string; choose: string;
    optKorea: string; optMedical: string; optParis: string; optOther: string;
    date: string; duration: string; durOptions: string[];
    message: string; placeholder: string; submit: string; note: string; success: string;
    responseLabel: string; responseValue: string;
    errSend: string; errNet: string;
  };
  guides: {
    title: string; description: string; eyebrow: string; h1: string; intro: string;
    langNote: string; read: string; empty: string; all: string;
  };
};

export const T: Record<Lang, IntlText> = {
  // ───────────────────────── ENGLISH
  en: {
    nav: { home: 'Home', korea: 'Trips to Korea', medical: 'Medical travel', guides: 'Korea travel guides', contact: 'Contact', quote: 'Get a quote' },
    footer: {
      tagline: 'Tailor-made trips to Korea, with interpreting and accompaniment — by a team with 25 years of Korean–French interpreting experience.',
      services: 'Services', info: 'Information',
      credit: 'Photos: Wikimedia Commons — Brady Bellini (CC0), Basile Morin, kallerna, Christian Bolz (CC BY-SA 4.0), IR Studio (KOGL Type 1).',
    },
    home: {
      title: "Trait d'Union Séoul — Tailor-made trips to Korea, with an interpreter at your side",
      description: 'Itinerary design, interpreting and accompaniment in Korea for English and French speakers: sightseeing, food, culture and medical or aesthetic care.',
      eyebrow: 'Séoul · Paris · Trait d’Union',
      h1a: 'Korea, ',
      h1b: 'without the language barrier.',
      lede: 'We design your trip to Korea around what you want to see, eat and do — and when you need it, a professional interpreter goes with you: at the palace, at the market, or at the clinic.',
      ctaPrimary: 'Get a quote',
      ctaGhost: 'See the services',
      servicesTitle: 'What we do',
      servicesIntro: 'Two ways to travel in Korea with someone who speaks both your language and Korean.',
      aboutEyebrow: 'About us',
      aboutTitle: 'A hyphen between two cultures.',
      about: [
        '“Trait d’union” means hyphen in French — the small line that joins two words. For 25 years our founder has been that line between Korean and French: interpreting for ministries, courts and hospitals in Paris and for companies such as LVMH, Air France, Veolia and Kia France.',
        'Our founder is also a French state-licensed guide (guide-conférencier) who has worked for 15 years in Paris museums, and the author of Korean audio guides for the Louvre, the Orangerie and Versailles. We now bring the same care to visitors travelling the other way — into Korea.',
      ],
      guidesTitle: 'Korea travel guides',
      guidesIntro: 'Practical, detailed guides written from Korean sources: how to get there, what to eat, where to stay, what locals know.',
      guidesCta: 'Browse all guides',
    },
    korea: {
      title: "Tailor-made trips to Korea — Trait d'Union Séoul",
      description: 'Personal itinerary design and an interpreter-companion for your trip to Seoul and the rest of Korea. Quote on request.',
      card: {
        name: 'Tailor-made trips to Korea',
        sub: 'Itinerary · interpreting · accompaniment',
        desc: 'Seoul’s palaces and alleys, Busan’s coast, Gyeongju’s temples, Jeonju’s food — we build a trip that fits your pace and interests, and an interpreter can go with you wherever the language gets in the way.',
        features: ['Day-by-day itinerary built around you', 'Interpreter-companion in English or French', 'Help with bookings, transport and apps', 'Cultural keys: etiquette, food, history'],
      },
      forWhom: 'Who it is for',
      forWhomList: [
        'First-time visitors who want a smooth, well-paced trip',
        'Families and small groups travelling together',
        'Travellers with a theme: food, K-culture, temples, history, nature',
        'Business visitors who need an interpreter for a few hours or days',
      ],
      included: 'Included',
      includedList: [
        'A consultation to understand your wishes, dates and budget',
        'A detailed itinerary (sights, food, transport times, practical tips)',
        'Advice on where to stay and help with bookings — made in your name, paid by you directly',
        'Optional interpreter-companion for the days you choose',
      ],
      notIncluded: 'Not included',
      notIncludedList: [
        'Flights, accommodation, transport and entrance fees (you book and pay them directly)',
        'Meals and personal expenses',
        'Travel insurance (strongly recommended)',
      ],
      how: 'How it works',
      howList: [
        'Tell us your dates, group size and what you would love to do',
        'We send a quote and a first itinerary within 48 hours',
        'We refine the plan together until it feels right',
        'If you booked an interpreter-companion, we meet you in Korea',
      ],
      note: 'Pricing is on request because every trip is different: it depends mostly on the number of days with an interpreter-companion. Interpreter availability depends on the language and dates — please ask early.',
    },
    medical: {
      title: "Medical and aesthetic travel to Korea: interpreting and accompaniment — Trait d'Union Séoul",
      description: 'Interpreter at your consultations and appointments in Korea (dermatology, plastic surgery, health check-ups), plus help organising your stay. We do not refer patients or take clinic commissions.',
      card: {
        name: 'Medical travel: interpreting & accompaniment',
        sub: 'Dermatology · plastic surgery · health check-ups',
        desc: 'Korea is one of the world’s leading destinations for dermatology, aesthetic care and health check-ups. We make sure you understand — and are understood — at every step, and we organise a calm stay around your treatment.',
        features: ['Interpreter at consultations and appointments', 'Translation of documents and aftercare instructions', 'Recovery-friendly accommodation and pace', 'Gentle sightseeing between appointments'],
      },
      whatWeDo: 'What we do',
      whatWeDoList: [
        'Interpret at consultations, before and after the procedure',
        'Translate quotes, consent forms, prescriptions and aftercare instructions',
        'Accompany you to appointments, the pharmacy and follow-up visits',
        'Organise your stay: accommodation near your clinic, transport, a pace that fits your recovery',
        'Plan light sightseeing for the days you feel well',
      ],
      whatWeDont: 'What we do not do',
      whatWeDontList: [
        'We are not a medical provider and give no medical advice',
        'We do not recommend clinics or doctors, and we take no commission from any clinic',
        'You choose your clinic and stay in direct contact with it; medical decisions are between you and your doctor',
      ],
      before: 'Before you choose a clinic',
      beforeList: [
        'Check that the clinic is registered to treat international patients (Medical Korea, the official government portal)',
        'Ask for a written quote and the name and specialty of the doctor who will operate',
        'Plan enough recovery days in Korea before flying home',
        'Check what your travel or health insurance covers',
      ],
      note: 'Pricing is on request and depends on the number of hours or days of interpreting and accompaniment.',
      areasTitle: 'Where we can help',
      areas: [
        {
          img: '/images/seoul/garosugil.jpg', credit: 'Sinsa-dong, Seoul — IR Studio (KOGL Type 1)',
          title: 'Dermatology and skin care',
          body: 'Laser treatments, skin boosters, acne and pigmentation care: much of Seoul’s dermatology happens in Gangnam and Sinsa, often in short appointments booked back to back. A consultation moves fast and uses a lot of technical vocabulary — this is where an interpreter makes the biggest difference.',
          points: ['We interpret your consultation word for word, including the questions you want to ask', 'We go through the treatment plan and the price list with you before you sign', 'We translate the home-care instructions and product names'],
        },
        {
          img: '/images/seoul/gangnam.jpg', credit: 'Gangnam, Seoul — kallerna (CC BY-SA 4.0)',
          title: 'Plastic and aesthetic surgery',
          body: 'For surgery, understanding matters even more: the procedure, the risks, the anaesthesia, the recovery and the follow-up visits. We are at your side on consultation day, on the day of the operation and at the check-ups, so nothing important is lost in translation.',
          points: ['Consultation and second-opinion visits at the clinics you have chosen', 'Consent forms and the surgeon’s explanations translated before you sign', 'Follow-up visits, stitch removal and the pharmacy', 'A written summary of your aftercare in your language'],
        },
        {
          img: '/images/seoul/cheonggyecheon.jpg', credit: 'Cheonggyecheon, Seoul — Basile Morin (CC BY-SA 4.0)',
          title: 'Health check-ups',
          body: 'Many Korean hospitals offer comprehensive check-up programmes for international visitors, done in a single morning. Results are usually given in Korean or English medical language — we help you understand them and take them home in a form your own doctor can read.',
          points: ['Interpreting during the check-up and the results consultation', 'Translation of the results summary', 'Help booking any follow-up appointment'],
        },
        {
          img: '/images/seoul/seoulforest.jpg', credit: 'Seoul Forest — Christian Bolz (CC BY-SA 4.0)',
          title: 'A calm stay around your treatment',
          body: 'Recovery goes better when the rest of the trip is simple. We help you choose a place to stay close to your clinic, plan short, quiet outings for the days you feel well — a park, a gallery, a café — and keep the busy sightseeing for before the treatment.',
          points: ['Accommodation near your clinic, booked in your name', 'Taxi, pharmacy and convenience-store help', 'Gentle outings on good days; shopping for skincare in Myeongdong when you are ready'],
        },
      ],
      journeyTitle: 'Your journey, step by step',
      journey: [
        { when: 'Before you leave', title: 'Preparation', text: 'You tell us which clinic you have chosen and what you plan to have done. We help you read their documents and prepare your questions, and plan your dates with enough recovery time.' },
        { when: 'Day 1', title: 'Arrival', text: 'Settling in near your clinic. We explain transport, payment apps and the neighbourhood.' },
        { when: 'Day 2', title: 'Consultation', text: 'We interpret the consultation and go through the quote and consent forms with you. You decide — there is no pressure from us, because we receive nothing from the clinic.' },
        { when: 'Treatment day', title: 'Treatment', text: 'We accompany you to the clinic and stay until you are ready to go back to your accommodation.' },
        { when: 'Recovery', title: 'Follow-up', text: 'Check-up visits, the pharmacy, and gentle outings when you feel like it.' },
        { when: 'After you return', title: 'Back home', text: 'A translated summary of your treatment and aftercare to share with your own doctor.' },
      ],
    },
    quote: 'On request', more: 'Learn more', ask: 'Get a quote',
    faqTitle: 'Frequently asked questions',
    faq: [
      { q: 'Which languages do you work in?', a: 'Korean with French or English, in both directions. Write to us in whichever language you prefer.' },
      { q: 'Do you sell package tours?', a: 'No. We design your itinerary and accompany you; flights, hotels and tickets are booked in your name and paid by you directly, so you keep full control.' },
      { q: 'Can you recommend a clinic?', a: 'No. We do not refer patients or take commissions from clinics. You choose your clinic; we make sure you can communicate clearly with it.' },
      { q: 'How far in advance should I contact you?', a: 'Ideally 4–8 weeks before your trip, especially for spring (cherry blossoms) and autumn, and if you need an interpreter on specific dates.' },
    ],
    contact: {
      eyebrow: 'Contact', title: 'Tell us about your trip', intro: 'Share your dates, group size and what you need. We reply within 48 hours.',
      name: 'Name', email: 'Email', people: 'Number of people', service: 'Service', choose: 'Please choose',
      optKorea: 'Tailor-made trip to Korea', optMedical: 'Medical travel: interpreting & accompaniment', optParis: 'Interpreting in Paris (Korean–French)', optOther: 'Other / question',
      date: 'Arrival date', duration: 'Length of stay', durOptions: ['A few days', '1 week', '2 weeks', 'More than 2 weeks', 'Not decided'],
      message: 'Your message', placeholder: 'What would you like to see or do? Anything we should know?', submit: 'Send my request',
      note: 'Your details are used only to answer your request and are handled in line with the GDPR.',
      success: 'Thank you — your request has been sent. We will reply by email within 48 hours.',
      responseLabel: 'Response time', responseValue: 'Within 48 hours',
      errSend: 'Your request could not be sent. Please try again later or email contact@traitdunionseoul.com.',
      errNet: 'Network error — please email contact@traitdunionseoul.com.',
    },
    guides: {
      title: "Korea travel guides — Trait d'Union Séoul",
      description: 'Practical guides to travelling in Korea: transport, food, neighbourhoods, day trips, where to stay — written from Korean sources.',
      eyebrow: 'Korea All In', h1: 'Korea travel guides', intro: 'Detailed, practical guides written from Korean sources and updated as we go. Each one opens on our travel blog, Korea All In.',
      langNote: '', read: 'Read the guide', empty: 'The guides could not be loaded right now.', all: 'See every guide on Korea All In',
    },
  },

  // ───────────────────────── FRANÇAIS
  fr: {
    nav: { home: 'Accueil', korea: 'Voyage en Corée', medical: 'Tourisme médical', guides: 'Guides de voyage', contact: 'Contact', quote: 'Demander un devis' },
    footer: {
      tagline: 'Voyages sur mesure en Corée, interprétariat et accompagnement — par une équipe forte de 25 ans d’interprétariat coréen-français.',
      services: 'Services', info: 'Informations',
      credit: 'Photos : Wikimedia Commons — Brady Bellini (CC0), Basile Morin, kallerna, Christian Bolz (CC BY-SA 4.0), IR Studio (KOGL Type 1).',
    },
    home: {
      title: "Trait d'Union Séoul — Voyages sur mesure en Corée, avec un interprète à vos côtés",
      description: 'Conception d’itinéraire, interprétariat et accompagnement en Corée pour les voyageurs francophones : visites, gastronomie, culture, soins médicaux et esthétiques. Interprétariat coréen-français à Paris.',
      eyebrow: 'Séoul · Paris · Trait d’Union',
      h1a: 'La Corée, ',
      h1b: 'sans la barrière de la langue.',
      lede: 'Nous construisons votre voyage en Corée autour de ce que vous voulez voir, goûter et vivre — et quand vous en avez besoin, un interprète professionnel vous accompagne : au palais, au marché ou à la clinique.',
      ctaPrimary: 'Demander un devis',
      ctaGhost: 'Voir les services',
      servicesTitle: 'Nos services',
      servicesIntro: 'Voyager en Corée avec quelqu’un qui parle votre langue et le coréen — et, à Paris, un interprète coréen-français de métier.',
      aboutEyebrow: 'À propos',
      aboutTitle: 'Un trait d’union entre deux cultures.',
      about: [
        'Depuis 25 ans, nous sommes ce trait d’union entre le coréen et le français : interprétariat auprès de la Mairie de Paris, du ministère de la Santé, du tribunal de Paris et de l’AP-HP, et d’entreprises comme LVMH, Air France, Veolia ou Kia France.',
        'Titulaire de la carte de guide-conférencier, notre responsable a passé quinze ans dans les musées parisiens et a réalisé les audioguides coréens du Louvre, de l’Orangerie et de Versailles. Nous mettons aujourd’hui le même soin au service des voyageurs qui font le chemin inverse — vers la Corée.',
      ],
      guidesTitle: 'Guides de voyage en Corée',
      guidesIntro: 'Des guides pratiques et détaillés, rédigés à partir de sources coréennes : comment s’y rendre, quoi manger, où dormir, ce que savent les habitants.',
      guidesCta: 'Voir tous les guides',
    },
    korea: {
      title: "Voyage sur mesure en Corée — Trait d'Union Séoul",
      description: 'Itinéraire personnalisé et interprète-accompagnateur francophone pour votre voyage à Séoul et dans toute la Corée. Sur devis.',
      card: {
        name: 'Voyage sur mesure en Corée',
        sub: 'Itinéraire · interprétariat · accompagnement',
        desc: 'Les palais et ruelles de Séoul, la côte de Busan, les temples de Gyeongju, la cuisine de Jeonju — nous composons un voyage à votre rythme, et un interprète peut vous accompagner partout où la langue fait obstacle.',
        features: ['Itinéraire jour par jour, pensé pour vous', 'Interprète-accompagnateur francophone', 'Aide aux réservations, transports et applis', 'Les clés culturelles : usages, cuisine, histoire'],
      },
      forWhom: 'Pour qui ?',
      forWhomList: [
        'Premier voyage en Corée, que l’on veut fluide et bien rythmé',
        'Familles et petits groupes',
        'Voyages à thème : gastronomie, culture coréenne, temples, histoire, nature',
        'Déplacements professionnels avec besoin d’un interprète quelques heures ou quelques jours',
      ],
      included: 'Compris',
      includedList: [
        'Un entretien pour comprendre vos envies, vos dates et votre budget',
        'Un itinéraire détaillé (visites, adresses, temps de trajet, conseils pratiques)',
        'Conseils d’hébergement et aide aux réservations — faites à votre nom et réglées directement par vous',
        'Interprète-accompagnateur en option, pour les jours de votre choix',
      ],
      notIncluded: 'Non compris',
      notIncludedList: [
        'Vols, hébergement, transports et entrées (réservés et payés directement par vous)',
        'Repas et dépenses personnelles',
        'Assurance voyage (vivement recommandée)',
      ],
      how: 'Comment ça marche',
      howList: [
        'Indiquez-nous vos dates, le nombre de voyageurs et vos envies',
        'Nous vous envoyons un devis et un premier itinéraire sous 48 heures',
        'Nous affinons le programme ensemble',
        'Si vous avez choisi un accompagnement, nous vous retrouvons en Corée',
      ],
      note: 'Tarif sur devis, car chaque voyage est différent : il dépend surtout du nombre de jours d’accompagnement. La disponibilité des interprètes dépend des dates — contactez-nous tôt.',
    },
    medical: {
      title: "Tourisme médical et esthétique en Corée : interprétariat et accompagnement — Trait d'Union Séoul",
      description: 'Un interprète francophone à vos consultations et rendez-vous en Corée (dermatologie, chirurgie esthétique, bilans de santé), et l’organisation de votre séjour. Ni orientation de patients, ni commission des cliniques.',
      card: {
        name: 'Tourisme médical : interprétariat et accompagnement',
        sub: 'Dermatologie · chirurgie esthétique · bilans de santé',
        desc: 'La Corée est l’une des premières destinations au monde pour la dermatologie, la médecine esthétique et les bilans de santé. Nous faisons en sorte que vous compreniez — et soyez compris — à chaque étape, et nous organisons un séjour serein autour de vos soins.',
        features: ['Interprète aux consultations et rendez-vous', 'Traduction des documents et consignes post-opératoires', 'Hébergement et rythme adaptés à la convalescence', 'Visites douces entre les rendez-vous'],
      },
      whatWeDo: 'Ce que nous faisons',
      whatWeDoList: [
        'Interpréter lors des consultations, avant et après l’intervention',
        'Traduire devis, formulaires de consentement, ordonnances et consignes de soins',
        'Vous accompagner aux rendez-vous, à la pharmacie et aux visites de contrôle',
        'Organiser le séjour : hébergement proche de votre clinique, transports, rythme adapté à la récupération',
        'Prévoir des visites légères pour les jours où vous vous sentez bien',
      ],
      whatWeDont: 'Ce que nous ne faisons pas',
      whatWeDontList: [
        'Nous ne sommes pas un prestataire médical et ne donnons aucun avis médical',
        'Nous ne recommandons ni clinique ni médecin, et ne percevons aucune commission',
        'Vous choisissez votre clinique et restez en contact direct avec elle ; les décisions médicales se prennent entre vous et votre médecin',
      ],
      before: 'Avant de choisir une clinique',
      beforeList: [
        'Vérifiez qu’elle est enregistrée pour accueillir des patients étrangers (Medical Korea, portail officiel du gouvernement coréen)',
        'Demandez un devis écrit ainsi que le nom et la spécialité du médecin qui opère',
        'Prévoyez assez de jours de convalescence en Corée avant le vol retour',
        'Vérifiez ce que couvre votre assurance voyage ou santé',
      ],
      note: 'Tarif sur devis, selon le nombre d’heures ou de jours d’interprétariat et d’accompagnement.',
      areasTitle: 'Nos domaines d’accompagnement',
      areas: [
        {
          img: '/images/seoul/garosugil.jpg', credit: 'Sinsa-dong, Séoul — IR Studio (KOGL Type 1)',
          title: 'Dermatologie et soins de la peau',
          body: 'Lasers, skin boosters, traitement de l’acné et des taches : une grande partie de la dermatologie séoulaise se concentre à Gangnam et Sinsa, avec des rendez-vous courts qui s’enchaînent. La consultation va vite et le vocabulaire est technique — c’est là qu’un interprète change tout.',
          points: ['Interprétation intégrale de la consultation, y compris les questions que vous voulez poser', 'Relecture avec vous du plan de traitement et des tarifs avant de signer', 'Traduction des consignes de soins à domicile et des noms de produits'],
        },
        {
          img: '/images/seoul/gangnam.jpg', credit: 'Gangnam, Séoul — kallerna (CC BY-SA 4.0)',
          title: 'Chirurgie plastique et esthétique',
          body: 'Pour une intervention chirurgicale, bien comprendre compte encore davantage : l’acte, les risques, l’anesthésie, la convalescence, les visites de contrôle. Nous sommes à vos côtés le jour de la consultation, le jour de l’intervention et lors des contrôles, pour que rien d’important ne se perde.',
          points: ['Consultations et deuxièmes avis dans les cliniques que vous avez choisies', 'Formulaires de consentement et explications du chirurgien traduits avant signature', 'Visites de contrôle, retrait des fils, pharmacie', 'Un récapitulatif écrit de vos soins post-opératoires en français'],
        },
        {
          img: '/images/seoul/cheonggyecheon.jpg', credit: 'Cheonggyecheon, Séoul — Basile Morin (CC BY-SA 4.0)',
          title: 'Bilans de santé',
          body: 'De nombreux hôpitaux coréens proposent aux visiteurs étrangers des bilans de santé complets, réalisés en une matinée. Les résultats sont généralement rédigés en coréen ou en anglais médical : nous vous aidons à les comprendre et à les rapporter sous une forme lisible par votre médecin traitant.',
          points: ['Interprétation pendant le bilan et la consultation des résultats', 'Traduction de la synthèse des résultats', 'Aide pour prendre un éventuel rendez-vous de suivi'],
        },
        {
          img: '/images/seoul/seoulforest.jpg', credit: 'Seoul Forest — Christian Bolz (CC BY-SA 4.0)',
          title: 'Un séjour serein autour de vos soins',
          body: 'La convalescence se passe mieux quand le reste du voyage est simple. Nous vous aidons à choisir un hébergement proche de votre clinique, à prévoir des sorties courtes et calmes les bons jours — un parc, une galerie, un café — et à garder les grandes visites pour avant les soins.',
          points: ['Hébergement proche de la clinique, réservé à votre nom', 'Aide pour les taxis, la pharmacie, les supérettes', 'Sorties douces les bons jours ; shopping cosmétique à Myeongdong quand vous êtes prêt(e)'],
        },
      ],
      journeyTitle: 'Votre parcours, étape par étape',
      journey: [
        { when: 'Avant le départ', title: 'Préparation', text: 'Vous nous indiquez la clinique choisie et les soins prévus. Nous vous aidons à lire leurs documents, à préparer vos questions et à fixer des dates avec assez de temps de récupération.' },
        { when: 'Jour 1', title: 'Arrivée', text: 'Installation près de la clinique. Nous vous expliquons les transports, les applis de paiement et le quartier.' },
        { when: 'Jour 2', title: 'Consultation', text: 'Nous interprétons la consultation et relisons avec vous le devis et les formulaires. Vous décidez librement : nous ne touchons rien de la clinique.' },
        { when: 'Jour J', title: 'Les soins', text: 'Nous vous accompagnons à la clinique et restons jusqu’à ce que vous puissiez rentrer à votre hébergement.' },
        { when: 'Convalescence', title: 'Suivi', text: 'Visites de contrôle, pharmacie, et sorties douces quand vous en avez envie.' },
        { when: 'Au retour', title: 'Chez vous', text: 'Un récapitulatif traduit de vos soins et consignes, à transmettre à votre médecin.' },
      ],
    },
    paris: {
      name: 'Interprétariat coréen-français à Paris',
      sub: 'Entreprises · institutions · rendez-vous',
      desc: 'Réunions, négociations, salons, rendez-vous administratifs ou médicaux : une interprète de conférence et de liaison forte de 25 ans d’expérience auprès des institutions et des grandes entreprises françaises.',
      features: ['Interprétation consécutive et de liaison', 'Préparation sur documents avant la mission', 'Confidentialité garantie', 'À partir d’une heure'],
      price: '100 € / heure',
    },
    quote: 'Sur devis', more: 'En savoir plus', ask: 'Demander un devis',
    faqTitle: 'Questions fréquentes',
    faq: [
      { q: 'Dans quelles langues travaillez-vous ?', a: 'Le coréen avec le français ou l’anglais, dans les deux sens. Écrivez-nous dans la langue de votre choix.' },
      { q: 'Vendez-vous des voyages à forfait ?', a: 'Non. Nous concevons votre itinéraire et vous accompagnons ; vols, hôtels et billets sont réservés à votre nom et réglés directement par vous.' },
      { q: 'Pouvez-vous me recommander une clinique ?', a: 'Non. Nous n’orientons pas de patients et ne touchons aucune commission. Vous choisissez votre clinique ; nous veillons à ce que vous puissiez communiquer clairement avec elle.' },
      { q: 'Combien de temps à l’avance faut-il vous contacter ?', a: 'Idéalement 4 à 8 semaines avant le départ, surtout au printemps (cerisiers en fleurs) et en automne, ou si vous avez besoin d’un interprète à des dates précises.' },
    ],
    contact: {
      eyebrow: 'Contact', title: 'Parlez-nous de votre projet', intro: 'Indiquez vos dates, le nombre de personnes et vos besoins. Réponse sous 48 heures.',
      name: 'Nom', email: 'E-mail', people: 'Nombre de personnes', service: 'Service', choose: 'Choisissez',
      optKorea: 'Voyage sur mesure en Corée', optMedical: 'Tourisme médical : interprétariat et accompagnement', optParis: 'Interprétariat coréen-français à Paris', optOther: 'Autre / question',
      date: 'Date d’arrivée', duration: 'Durée du séjour', durOptions: ['Quelques jours', '1 semaine', '2 semaines', 'Plus de 2 semaines', 'Pas encore décidé'],
      message: 'Votre message', placeholder: 'Ce que vous aimeriez voir ou faire, ce que nous devons savoir…', submit: 'Envoyer ma demande',
      note: 'Vos données servent uniquement à répondre à votre demande et sont traitées conformément au RGPD.',
      success: 'Merci — votre demande a bien été envoyée. Nous vous répondons par e-mail sous 48 heures.',
      responseLabel: 'Délai de réponse', responseValue: 'Sous 48 heures',
      errSend: 'Votre demande n’a pas pu être envoyée. Réessayez plus tard ou écrivez à contact@traitdunionseoul.com.',
      errNet: 'Erreur réseau — écrivez-nous à contact@traitdunionseoul.com.',
    },
    guides: {
      title: "Guides de voyage en Corée — Trait d'Union Séoul",
      description: 'Guides pratiques pour voyager en Corée : transports, gastronomie, quartiers, excursions, hébergement — rédigés à partir de sources coréennes.',
      eyebrow: 'Korea All In', h1: 'Guides de voyage en Corée', intro: 'Des guides détaillés et pratiques, rédigés à partir de sources coréennes et mis à jour au fil de l’eau. Chacun s’ouvre sur notre blog de voyage, Korea All In.',
      langNote: 'Les guides sont pour l’instant rédigés en anglais.', read: 'Lire le guide', empty: 'Les guides n’ont pas pu être chargés pour le moment.', all: 'Tous les guides sur Korea All In',
    },
  },

  // ───────────────────────── ESPAÑOL
  es: {
    nav: { home: 'Inicio', korea: 'Viajes a Corea', medical: 'Turismo médico', guides: 'Guías de viaje', contact: 'Contacto', quote: 'Pedir presupuesto' },
    footer: {
      tagline: 'Guías para viajar por Corea, escritas a partir de fuentes coreanas — por un equipo con 25 años de experiencia entre Corea y Francia.',
      services: 'Guías', info: 'Información',
      credit: 'Fotos: Wikimedia Commons — Brady Bellini (CC0), Basile Morin, kallerna, Christian Bolz (CC BY-SA 4.0), IR Studio (KOGL Type 1).',
    },
    home: {
      title: "Trait d'Union Séoul — Guías para viajar por Corea",
      description: 'Guías prácticas para viajar por Corea escritas a partir de fuentes coreanas: qué comer, adónde ir, cómo moverse y lo que saben los locales.',
      eyebrow: 'Séoul · Paris · Trait d’Union',
      h1a: 'Corea, ',
      h1b: 'contada desde dentro.',
      lede: 'Guías prácticas escritas a partir de fuentes coreanas — prensa local, blogs y programas de cocina — para descubrir lo que comen, visitan y saben los propios coreanos.',
      ctaPrimary: 'Ver las guías',
      ctaGhost: 'Comida coreana',
      servicesTitle: 'Nuestros servicios',
      servicesIntro: 'Dos maneras de viajar por Corea con alguien que habla tu idioma y el coreano.',
      aboutEyebrow: 'Quiénes somos',
      aboutTitle: 'Un guion entre dos culturas.',
      about: [
        '“Trait d’union” significa guion en francés: la pequeña línea que une dos palabras. Desde hace 25 años somos esa línea entre el coreano y el francés: interpretación para el Ayuntamiento de París, el Ministerio de Sanidad, los tribunales y hospitales de París, y para empresas como LVMH, Air France, Veolia o Kia France.',
        'Nuestra responsable tiene además la licencia oficial de guía del Estado francés, quince años de experiencia en los museos de París, y ha creado las audioguías en coreano del Louvre, la Orangerie y Versalles. Hoy compartimos en estas guías lo que sabemos de Corea, con el mismo cuidado.',
      ],
      guidesTitle: 'Guías de viaje por Corea',
      guidesIntro: 'Guías prácticas y detalladas, escritas a partir de fuentes coreanas: cómo llegar, qué comer, dónde dormir, lo que saben los locales.',
      guidesCta: 'Ver todas las guías',
    },
    korea: {
      title: "Viajes a medida a Corea — Trait d'Union Séoul",
      description: 'Itinerario personalizado e intérprete-acompañante de habla hispana para tu viaje a Seúl y al resto de Corea. Presupuesto a medida.',
      card: {
        name: 'Viajes a medida a Corea',
        sub: 'Itinerario · interpretación · acompañamiento',
        desc: 'Los palacios y callejones de Seúl, la costa de Busan, los templos de Gyeongju, la cocina de Jeonju: creamos un viaje a tu ritmo, y un intérprete puede acompañarte allí donde el idioma sea un obstáculo.',
        features: ['Itinerario día a día, pensado para ti', 'Intérprete-acompañante de habla hispana', 'Ayuda con reservas, transporte y aplicaciones', 'Claves culturales: costumbres, comida, historia'],
      },
      forWhom: '¿Para quién?',
      forWhomList: [
        'Primer viaje a Corea, que quieres cómodo y bien organizado',
        'Familias y grupos pequeños',
        'Viajes temáticos: gastronomía, cultura coreana, templos, historia, naturaleza',
        'Viajes de negocios que necesitan un intérprete unas horas o unos días',
      ],
      included: 'Incluido',
      includedList: [
        'Una conversación inicial para conocer tus deseos, fechas y presupuesto',
        'Un itinerario detallado (visitas, restaurantes, tiempos de trayecto, consejos prácticos)',
        'Consejos de alojamiento y ayuda con las reservas — a tu nombre y pagadas directamente por ti',
        'Intérprete-acompañante opcional, los días que elijas',
      ],
      notIncluded: 'No incluido',
      notIncludedList: [
        'Vuelos, alojamiento, transporte y entradas (los reservas y pagas tú directamente)',
        'Comidas y gastos personales',
        'Seguro de viaje (muy recomendable)',
      ],
      how: 'Cómo funciona',
      howList: [
        'Cuéntanos tus fechas, cuántas personas viajan y qué te gustaría hacer',
        'Te enviamos un presupuesto y un primer itinerario en 48 horas',
        'Ajustamos juntos el programa',
        'Si contrataste acompañamiento, nos vemos en Corea',
      ],
      note: 'Presupuesto a medida, porque cada viaje es distinto: depende sobre todo de los días de acompañamiento. La disponibilidad de intérpretes depende de las fechas; escríbenos con antelación.',
    },
    medical: {
      title: "Turismo médico y estético en Corea: interpretación y acompañamiento — Trait d'Union Séoul",
      description: 'Intérprete de habla hispana en tus consultas y citas en Corea (dermatología, cirugía estética, chequeos médicos) y organización de tu estancia. No derivamos pacientes ni cobramos comisiones de clínicas.',
      card: {
        name: 'Turismo médico: interpretación y acompañamiento',
        sub: 'Dermatología · cirugía estética · chequeos',
        desc: 'Corea es uno de los principales destinos del mundo en dermatología, medicina estética y chequeos médicos. Nos aseguramos de que entiendas —y te entiendan— en cada paso, y organizamos una estancia tranquila en torno a tu tratamiento.',
        features: ['Intérprete en consultas y citas', 'Traducción de documentos e indicaciones posoperatorias', 'Alojamiento y ritmo pensados para la recuperación', 'Visitas suaves entre citas'],
      },
      whatWeDo: 'Qué hacemos',
      whatWeDoList: [
        'Interpretar en las consultas, antes y después del tratamiento',
        'Traducir presupuestos, consentimientos, recetas e indicaciones de cuidado',
        'Acompañarte a las citas, a la farmacia y a las revisiones',
        'Organizar la estancia: alojamiento cerca de tu clínica, transporte, un ritmo adecuado a la recuperación',
        'Planear visitas ligeras para los días en que te sientas bien',
      ],
      whatWeDont: 'Qué no hacemos',
      whatWeDontList: [
        'No somos un proveedor médico ni damos consejo médico',
        'No recomendamos clínicas ni médicos, y no cobramos comisiones de ninguna clínica',
        'Tú eliges tu clínica y mantienes el contacto directo con ella; las decisiones médicas son entre tú y tu médico',
      ],
      before: 'Antes de elegir una clínica',
      beforeList: [
        'Comprueba que está registrada para atender a pacientes extranjeros (Medical Korea, portal oficial del Gobierno coreano)',
        'Pide un presupuesto por escrito y el nombre y la especialidad del médico que opera',
        'Prevé suficientes días de recuperación en Corea antes del vuelo de regreso',
        'Comprueba qué cubre tu seguro de viaje o de salud',
      ],
      note: 'Presupuesto a medida, según las horas o días de interpretación y acompañamiento.',
      areasTitle: 'En qué te acompañamos',
      areas: [
        {
          img: '/images/seoul/garosugil.jpg', credit: 'Sinsa-dong, Seúl — IR Studio (KOGL Type 1)',
          title: 'Dermatología y cuidado de la piel',
          body: 'Láser, skin boosters, tratamientos para el acné y las manchas: buena parte de la dermatología de Seúl se concentra en Gangnam y Sinsa, con citas cortas una tras otra. La consulta va rápido y el vocabulario es técnico; ahí es donde un intérprete marca la diferencia.',
          points: ['Interpretamos toda la consulta, incluidas las preguntas que quieras hacer', 'Revisamos contigo el plan de tratamiento y los precios antes de firmar', 'Traducimos las indicaciones de cuidado en casa y los nombres de los productos'],
        },
        {
          img: '/images/seoul/gangnam.jpg', credit: 'Gangnam, Seúl — kallerna (CC BY-SA 4.0)',
          title: 'Cirugía plástica y estética',
          body: 'En una cirugía, entenderlo todo importa aún más: el procedimiento, los riesgos, la anestesia, la recuperación y las revisiones. Estamos a tu lado el día de la consulta, el día de la operación y en los controles, para que no se pierda nada importante.',
          points: ['Consultas y segundas opiniones en las clínicas que tú elijas', 'Consentimientos y explicaciones del cirujano traducidos antes de firmar', 'Revisiones, retirada de puntos y farmacia', 'Un resumen por escrito de tus cuidados posoperatorios en español'],
        },
        {
          img: '/images/seoul/cheonggyecheon.jpg', credit: 'Cheonggyecheon, Seúl — Basile Morin (CC BY-SA 4.0)',
          title: 'Chequeos médicos',
          body: 'Muchos hospitales coreanos ofrecen a los visitantes extranjeros chequeos completos que se hacen en una sola mañana. Los resultados suelen estar en coreano o en inglés médico: te ayudamos a entenderlos y a llevártelos en una forma que tu médico pueda leer.',
          points: ['Interpretación durante el chequeo y la consulta de resultados', 'Traducción del resumen de resultados', 'Ayuda para pedir una cita de seguimiento si hace falta'],
        },
        {
          img: '/images/seoul/seoulforest.jpg', credit: 'Seoul Forest — Christian Bolz (CC BY-SA 4.0)',
          title: 'Una estancia tranquila en torno a tu tratamiento',
          body: 'La recuperación va mejor cuando el resto del viaje es sencillo. Te ayudamos a elegir alojamiento cerca de tu clínica, a planear salidas cortas y tranquilas los días buenos —un parque, una galería, un café— y a dejar las visitas intensas para antes del tratamiento.',
          points: ['Alojamiento cerca de la clínica, reservado a tu nombre', 'Ayuda con taxis, farmacia y tiendas de conveniencia', 'Salidas suaves los días buenos; compras de cosmética en Myeongdong cuando te apetezca'],
        },
      ],
      journeyTitle: 'Tu viaje, paso a paso',
      journey: [
        { when: 'Antes de salir', title: 'Preparación', text: 'Nos dices qué clínica has elegido y qué tratamiento tienes previsto. Te ayudamos a leer sus documentos, preparar tus preguntas y fijar fechas con tiempo suficiente de recuperación.' },
        { when: 'Día 1', title: 'Llegada', text: 'Te instalas cerca de la clínica. Te explicamos el transporte, las aplicaciones de pago y el barrio.' },
        { when: 'Día 2', title: 'Consulta', text: 'Interpretamos la consulta y revisamos contigo el presupuesto y los consentimientos. Tú decides con libertad: no recibimos nada de la clínica.' },
        { when: 'Día del tratamiento', title: 'Tratamiento', text: 'Te acompañamos a la clínica y nos quedamos hasta que puedas volver a tu alojamiento.' },
        { when: 'Recuperación', title: 'Seguimiento', text: 'Revisiones, farmacia y salidas tranquilas cuando te apetezca.' },
        { when: 'Al volver', title: 'En casa', text: 'Un resumen traducido de tu tratamiento y tus cuidados para tu médico.' },
      ],
    },
    quote: 'A consultar', more: 'Más información', ask: 'Pedir presupuesto',
    faqTitle: 'Preguntas frecuentes',
    faq: [
      { q: '¿En qué idiomas trabajáis?', a: 'Coreano con español, inglés o francés. Escríbenos en el idioma que prefieras.' },
      { q: '¿Vendéis paquetes turísticos?', a: 'No. Diseñamos tu itinerario y te acompañamos; vuelos, hoteles y entradas se reservan a tu nombre y los pagas tú directamente.' },
      { q: '¿Podéis recomendarme una clínica?', a: 'No. No derivamos pacientes ni cobramos comisiones. Tú eliges tu clínica; nosotros nos aseguramos de que puedas comunicarte con ella con claridad.' },
      { q: '¿Con cuánta antelación debo escribiros?', a: 'Idealmente 4 a 8 semanas antes del viaje, sobre todo en primavera (cerezos en flor) y otoño, o si necesitas intérprete en fechas concretas.' },
    ],
    contact: {
      eyebrow: 'Contacto', title: 'Cuéntanos tu viaje', intro: 'Indícanos tus fechas, cuántas personas sois y qué necesitas. Respondemos en 48 horas.',
      name: 'Nombre', email: 'Correo electrónico', people: 'Número de personas', service: 'Servicio', choose: 'Elige una opción',
      optKorea: 'Viaje a medida a Corea', optMedical: 'Turismo médico: interpretación y acompañamiento', optParis: 'Interpretación en París (coreano-francés)', optOther: 'Otro / consulta',
      date: 'Fecha de llegada', duration: 'Duración de la estancia', durOptions: ['Unos días', '1 semana', '2 semanas', 'Más de 2 semanas', 'Sin decidir'],
      message: 'Tu mensaje', placeholder: '¿Qué te gustaría ver o hacer? ¿Algo que debamos saber?', submit: 'Enviar mi solicitud',
      note: 'Tus datos solo se usan para responder a tu solicitud y se tratan conforme al RGPD.',
      success: 'Gracias: tu solicitud se ha enviado. Te responderemos por correo en 48 horas.',
      responseLabel: 'Tiempo de respuesta', responseValue: 'En 48 horas',
      errSend: 'No se pudo enviar tu solicitud. Inténtalo más tarde o escribe a contact@traitdunionseoul.com.',
      errNet: 'Error de red: escríbenos a contact@traitdunionseoul.com.',
    },
    guides: {
      title: "Guías de viaje por Corea — Trait d'Union Séoul",
      description: 'Guías prácticas para viajar por Corea: transporte, gastronomía, barrios, excursiones y alojamiento, escritas a partir de fuentes coreanas.',
      eyebrow: 'Korea All In', h1: 'Guías de viaje por Corea', intro: 'Guías detalladas y prácticas, escritas a partir de fuentes coreanas y actualizadas continuamente. Cada una se abre en nuestro blog de viajes, Korea All In.',
      langNote: 'Por ahora, las guías están escritas en inglés.', read: 'Leer la guía', empty: 'No se han podido cargar las guías en este momento.', all: 'Todas las guías en Korea All In',
    },
  },
};

export const isLang = (x: string | undefined): x is Lang => !!x && (LANGS as readonly string[]).includes(x);
