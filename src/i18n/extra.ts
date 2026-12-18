// 외국어판 추가 페이지(한국 음식 안내·한국어 통역) 문구. intl.ts 와 같은 LANGS 를 쓴다.
import type { Lang } from './intl';

type Box = { title: string; sub: string; body: string; points: string[] };
export type ExtraText = {
  nav: { food: string; interpreter?: string };
  food: {
    title: string; description: string; eyebrow: string; h1a: string; h1b: string; intro: string;
    tips: { title: string; body: string }[];
    listTitle: string; listIntro: string; read: string; empty: string; all: string;
    ctaTitle: string; ctaBody: string; ctaPrimary: string; ctaGhost: string;
  };
  interp?: {
    title: string; description: string; eyebrow: string; h1a: string; h1b: string; intro: string;
    boxes: Box[];
    howTitle: string; how: string[];
    whyTitle: string; why: string[];
    note: string;
    ctaTitle: string; ctaBody: string; ctaPrimary: string; ctaGhost: string;
  };
};

export const FOOD_LABELS = ['Food', 'Restaurants', 'Markets'];

export const X: Record<Lang, ExtraText> = {
  // ───────────────────────── ENGLISH
  en: {
    nav: { food: 'Korean food', interpreter: 'Korean interpreter' },
    food: {
      title: "Where and what to eat in Korea — Trait d'Union Séoul",
      description: 'Korean food guides written from Korean sources: markets, local alleys, restaurants, street food — and the table manners nobody tells you about.',
      eyebrow: 'Korea · Food', h1a: 'Eat like ', h1b: 'a local in Korea',
      intro: 'Grilled pork in a smoky alley, a bowl of gukbap at 7 a.m., knife-cut noodles in a market hall: the best of Korea is often on a plastic stool. Our guides are researched in Korean — local news, Korean blogs and food shows — so you find the places Koreans actually queue for.',
      tips: [
        { title: 'One dish, one restaurant', body: 'Many Korean restaurants do one thing only — naengmyeon, gukbap, dakgalbi. If the sign shows a single dish and locals are queuing, you are in the right place.' },
        { title: 'Side dishes are free', body: 'Banchan — kimchi and the small plates that come with your meal — are included and refilled on request. Water is free too, usually self-service.' },
        { title: 'Two portions minimum', body: 'Barbecue and stews are often served for two or more. Solo travellers can look for “1인분 가능” (single portion available) or eat at the counter.' },
        { title: 'Pay on the way out, no tip', body: 'You pay at the counter by the door when you leave. Tipping is not part of Korean culture and is never expected.' },
      ],
      listTitle: 'Food guides', listIntro: 'Each guide opens on our travel blog, Korea All In.',
      read: 'Read the guide', empty: 'The guides could not be loaded right now.', all: 'All guides on Korea All In',
      ctaTitle: 'Want someone to order for you?',
      ctaBody: 'Menus in Korean only, ordering kiosks, allergies, halal or vegetarian needs: an interpreter-companion turns a stressful meal into the best part of the day.',
      ctaPrimary: 'Plan a food trip', ctaGhost: 'Korean interpreter',
    },
    interp: {
      title: "Korean interpreter for English speakers — Seoul and Paris — Trait d'Union Séoul",
      description: 'Professional Korean interpreting for meetings, trade fairs, factory visits, administrative and medical appointments in Korea, and for Korean partners visiting France. Quote on request.',
      eyebrow: 'Interpreting · 통역', h1a: 'A Korean interpreter ', h1b: 'who works for you',
      intro: 'Whether you are negotiating with a Korean supplier, visiting a trade fair in Seoul or welcoming Korean partners in Paris, we put a professional interpreter at your side — someone who understands both the words and the way business is done in Korea.',
      boxes: [
        {
          title: 'In Korea', sub: 'Seoul, Busan and beyond',
          body: 'An interpreter-companion for the days you need one, from a two-hour meeting to a full week on the road.',
          points: ['Business meetings and negotiations', 'Trade fairs and exhibitions (COEX, KINTEX, BEXCO)', 'Factory and supplier visits', 'Administrative, legal and banking appointments', 'Medical consultations — see our medical travel page'],
        },
        {
          title: 'In France', sub: 'Paris and Île-de-France',
          body: 'For French companies and institutions working with Korean partners — the work our founder has done for 25 years.',
          points: ['Meetings and site visits with Korean delegations', 'Ministries, courts, hospitals and city services', 'Business dinners and receptions', 'Cultural visits for Korean guests'],
        },
      ],
      howTitle: 'How it works',
      how: ['Tell us the dates, the place, the subject and the language you need', 'We confirm an interpreter and send a quote within 48 hours', 'Send us your documents in advance so the interpreter can prepare the vocabulary', 'On the day, the interpreter meets you on site'],
      whyTitle: 'Why us',
      why: ['25 years of Korean–French interpreting for ministries, courts, hospitals and companies such as LVMH, Air France, Veolia and Kia France', 'Consecutive and escort interpreting, from one hour', 'Korean ⇄ French and Korean ⇄ English, in both directions', 'Strict confidentiality on everything we hear and read'],
      note: 'Pricing is on request: it depends on the length, the place and the subject. Please ask early if you need specific dates.',
      ctaTitle: 'Need an interpreter on specific dates?',
      ctaBody: 'Tell us where, when and what for. We reply within 48 hours with availability and a quote.',
      ctaPrimary: 'Ask for a quote', ctaGhost: 'Trips to Korea',
    },
  },

  // ───────────────────────── FRANÇAIS
  fr: {
    nav: { food: 'Cuisine coréenne', interpreter: 'Interprète coréen' },
    food: {
      title: "Où et quoi manger en Corée — Trait d'Union Séoul",
      description: 'Guides de la cuisine coréenne écrits à partir de sources coréennes : marchés, ruelles, restaurants, street food — et les usages à table que personne ne vous explique.',
      eyebrow: 'Corée · Cuisine', h1a: 'Manger comme ', h1b: 'un Coréen',
      intro: 'Du porc grillé dans une ruelle enfumée, un bol de gukbap à 7 heures du matin, des nouilles coupées au couteau sous la halle d’un marché : le meilleur de la Corée se déguste souvent sur un tabouret en plastique. Nos guides sont préparés en coréen — presse locale, blogs coréens, émissions culinaires — pour vous mener là où les Coréens font vraiment la queue.',
      tips: [
        { title: 'Un plat, un restaurant', body: 'Beaucoup de restaurants coréens ne servent qu’une spécialité : naengmyeon, gukbap, dakgalbi. Une enseigne avec un seul plat et une file d’habitués : vous êtes au bon endroit.' },
        { title: 'Les accompagnements sont offerts', body: 'Les banchan — kimchi et petites assiettes servis avec le repas — sont compris et resservis à la demande. L’eau aussi est gratuite, souvent en libre-service.' },
        { title: 'Deux portions minimum', body: 'Le barbecue et les ragoûts se commandent souvent pour deux personnes au moins. Seul, cherchez la mention « 1인분 가능 » (portion individuelle) ou mangez au comptoir.' },
        { title: 'On paie en sortant, sans pourboire', body: 'On règle à la caisse près de la porte en partant. Le pourboire ne fait pas partie de la culture coréenne et n’est jamais attendu.' },
      ],
      listTitle: 'Nos guides gourmands', listIntro: 'Chaque guide s’ouvre sur notre blog de voyage, Korea All In (en anglais).',
      read: 'Lire le guide', empty: 'Les guides ne peuvent pas être chargés pour le moment.', all: 'Tous les guides sur Korea All In',
      ctaTitle: 'Envie que quelqu’un commande pour vous ?',
      ctaBody: 'Cartes uniquement en coréen, bornes de commande, allergies, régime halal ou végétarien : avec un interprète-accompagnateur, le repas devient le meilleur moment de la journée.',
      ctaPrimary: 'Préparer un voyage gourmand', ctaGhost: 'Interprète coréen',
    },
    interp: {
      title: "Interprète coréen-français à Séoul et à Paris — Trait d'Union Séoul",
      description: 'Interprétation coréen-français professionnelle : réunions, salons, visites d’usine, rendez-vous administratifs et médicaux en Corée, et accueil de partenaires coréens en France. Sur devis.',
      eyebrow: 'Interprétation · 통역', h1a: 'Un interprète coréen ', h1b: 'à vos côtés',
      intro: 'Que vous négociiez avec un fournisseur coréen, que vous exposiez sur un salon à Séoul ou que vous accueilliez des partenaires coréens à Paris, nous mettons à vos côtés un interprète professionnel — quelqu’un qui comprend les mots, mais aussi la manière de travailler en Corée.',
      boxes: [
        {
          title: 'En Corée', sub: 'Séoul, Busan et au-delà',
          body: 'Un interprète-accompagnateur pour les jours où vous en avez besoin, d’une réunion de deux heures à une semaine de déplacements.',
          points: ['Réunions et négociations commerciales', 'Salons et expositions (COEX, KINTEX, BEXCO)', 'Visites d’usines et de fournisseurs', 'Rendez-vous administratifs, juridiques et bancaires', 'Consultations médicales — voir notre page tourisme médical'],
        },
        {
          title: 'En France', sub: 'Paris et Île-de-France',
          body: 'Pour les entreprises et institutions françaises qui travaillent avec des partenaires coréens — le métier de notre responsable depuis 25 ans.',
          points: ['Réunions et visites de sites avec des délégations coréennes', 'Ministères, tribunaux, hôpitaux et services municipaux', 'Dîners d’affaires et réceptions', 'Visites culturelles pour vos invités coréens'],
        },
      ],
      howTitle: 'Comment ça marche',
      how: ['Indiquez-nous les dates, le lieu, le sujet et la langue souhaitée', 'Nous confirmons un interprète et envoyons un devis sous 48 heures', 'Transmettez vos documents à l’avance pour que l’interprète prépare le vocabulaire', 'Le jour J, l’interprète vous rejoint sur place'],
      whyTitle: 'Pourquoi nous',
      why: ['25 ans d’interprétation coréen-français pour des ministères, des tribunaux, des hôpitaux et des entreprises comme LVMH, Air France, Veolia ou Kia France', 'Interprétation consécutive et de liaison, à partir d’une heure', 'Coréen ⇄ français et coréen ⇄ anglais, dans les deux sens', 'Confidentialité absolue sur tout ce que nous entendons et lisons'],
      note: 'Tarif sur devis : il dépend de la durée, du lieu et du sujet. Contactez-nous tôt si vous avez des dates précises.',
      ctaTitle: 'Besoin d’un interprète à des dates précises ?',
      ctaBody: 'Dites-nous où, quand et pour quoi. Nous répondons sous 48 heures avec nos disponibilités et un devis.',
      ctaPrimary: 'Demander un devis', ctaGhost: 'Voyage en Corée',
    },
  },

  // ───────────────────────── ESPAÑOL
  es: {
    nav: { food: 'Comida coreana' },
    food: {
      title: "Dónde y qué comer en Corea — Trait d'Union Séoul",
      description: 'Guías de comida coreana escritas a partir de fuentes coreanas: mercados, callejones, restaurantes, comida callejera y los modales en la mesa que nadie te cuenta.',
      eyebrow: 'Corea · Comida', h1a: 'Come como ', h1b: 'un coreano',
      intro: 'Cerdo a la parrilla en un callejón lleno de humo, un tazón de gukbap a las siete de la mañana, fideos cortados a cuchillo en la nave de un mercado: lo mejor de Corea suele servirse en un taburete de plástico. Preparamos nuestras guías en coreano — prensa local, blogs coreanos, programas de cocina — para llevarte a donde los coreanos de verdad hacen cola.',
      tips: [
        { title: 'Un plato, un restaurante', body: 'Muchos restaurantes coreanos sirven una sola especialidad: naengmyeon, gukbap, dakgalbi. Si el letrero muestra un único plato y hay cola de vecinos, has acertado.' },
        { title: 'Las guarniciones son gratis', body: 'Los banchan — el kimchi y los platillos que acompañan la comida — están incluidos y se rellenan si los pides. El agua también es gratis, casi siempre de autoservicio.' },
        { title: 'Mínimo dos raciones', body: 'La barbacoa y los guisos suelen pedirse para dos personas o más. Si viajas solo, busca el cartel «1인분 가능» (ración individual) o come en la barra.' },
        { title: 'Se paga al salir, sin propina', body: 'Se paga en la caja junto a la puerta al marcharse. La propina no forma parte de la cultura coreana y nadie la espera.' },
      ],
      listTitle: 'Guías gastronómicas', listIntro: 'Cada guía se abre en nuestro blog de viajes, Korea All In (en inglés).',
      read: 'Leer la guía', empty: 'Ahora mismo no se pueden cargar las guías.', all: 'Todas las guías en Korea All In',
      ctaTitle: '¿Más ideas para tu viaje?',
      ctaBody: 'Transporte, barrios, excursiones y alojamiento: todas nuestras guías de Corea, escritas a partir de fuentes coreanas.',
      ctaPrimary: 'Ver todas las guías', ctaGhost: 'Korea All In',
    },
    // 스페인어판은 통역 업무를 싣지 않는다 (2026-12-18 결정)
  },
};
