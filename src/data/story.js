/**
 * Données narratives strictement fidèles à l'histoire de TchatzDev.
 * Aucune statistique, date ou réalisation fictive.
 * - ClassTrack : projet encore en cours.
 * - Content Creators Day (CCD) : événement en préparation, prévu en avril 2027 à Porto-Novo.
 * - Statistiques TchatzDev : 6 300 abonnés, 100 000 interactions (sans période inventée).
 */

export const PROJECT_META = {
  title: 'THE LAST CHAPTER',
  slogan: 'GOODBYE 2026. HELLO 2027.',
  challenge: 'OPEN THE DOOR 2027',
  signature: 'An experience imagined and developed by TchatzDev.',
  motto: "Don't just watch the future. Build it.",
  portfolioUrl: 'https://samsonadjaho.vercel.app/',
  pillars: ['I STARTED', 'I STRUGGLED', 'I GREW'],
};

export const SCENE_TEXTS = {
  arrival: {
    lines: [
      'Chaque fin porte en elle un nouveau commencement.',
      'Prenez un instant.',
      "C'est ici que l'histoire change.",
    ],
  },
  lastChapter: {
    quote: 'Chaque chapitre doit prendre fin.',
    closing: 'Merci, 2026.',
  },
  transition: {
    lines: ['Le passé est derrière nous.', "L'avenir nous attend."],
  },
  hello2027: {
    lines: [
      'Une nouvelle année.',
      'Un nouveau chapitre.',
      'Bienvenue en 2027.',
    ],
  },
  nextChapter: {
    question: "Qu'emporterez-vous avec vous en 2027 ?",
    choices: [
      {
        id: 'dream',
        label: 'A dream to pursue',
        subtitle: 'Un rêve à poursuivre',
        reflection:
          "Chaque grand projet commence par une idée que l'on refuse d'abandonner.",
      },
      {
        id: 'promise',
        label: 'A promise to keep',
        subtitle: 'Une promesse à tenir',
        reflection:
          "La constance dans l'effort transforme les intentions en réalité.",
      },
      {
        id: 'beginning',
        label: 'A new beginning',
        subtitle: 'Un nouveau commencement',
        reflection:
          "L'important n'est pas d'où l'on vient, mais le premier pas qu'on choisit de faire.",
      },
    ],
  },
  finale: {
    headline: 'Le prochain chapitre vous appartient.',
    greeting: 'HAPPY NEW YEAR 2027',
    signature: 'An experience imagined and developed by TchatzDev.',
    motto: "Don't just watch the future. Build it.",
  },
};

export const GOODBYE_2026_CHAPTERS = [
  {
    id: 'victories',
    tag: '01 / I GREW',
    title: 'MY VICTORIES',
    accent: '#d8a85c',
    position: [-2.7, 0.35, -0.6],
    items: [
      {
        label: 'Major de promotion — Licence 1',
        detail: 'Systèmes Informatiques et Logiciels · ESM-Bénin',
      },
      {
        label: 'Moyenne de 15,15 / 20',
        detail: 'Admission par concours avec réduction des frais de scolarité',
      },
      {
        label: 'Licence 2 en cours',
        detail: 'Un parcours non linéaire, fait de reprises et de progrès',
      },
      {
        label: 'Naissance de TchatzDev',
        detail: 'Lancé le 18 août 2026',
      },
    ],
  },
  {
    id: 'built',
    tag: '02 / I STARTED',
    title: 'WHAT I BUILT',
    accent: '#c94a4a',
    position: [2.7, 0.25, -1.2],
    items: [
      {
        label: 'Juillet 2026 — Premiers pas web & GitHub',
        detail: 'HTML, CSS, JavaScript et expérimentations concrètes',
      },
      {
        label: 'Novembre 2026 — Meilleur mois GitHub',
        detail: 'Un pic de régularité malgré une période difficile',
      },
      {
        label: 'Backend, API & bases de données',
        detail: 'Premiers travaux plus approfondis',
      },
      {
        label: 'ClassTrack (en cours)',
        detail: 'Projet en développement actif, pas encore finalisé',
      },
      {
        label: 'Portfolio personnel',
        detail: 'samsonadjaho.vercel.app',
        href: 'https://samsonadjaho.vercel.app/',
      },
    ],
  },
  {
    id: 'impact',
    tag: '03 / COMMUNITY',
    title: 'THE PEOPLE & THE IMPACT',
    accent: '#e09b52',
    position: [-2.2, -0.55, -2.1],
    items: [
      {
        label: '6 300 abonnés',
        detail: 'Communauté TchatzDev à la fin de 2026',
      },
      {
        label: '100 000 interactions',
        detail: "Un espace de création, d'apprentissage et de rencontres",
      },
      {
        label: 'Campus One',
        detail: "Intervention IA & cybersécurité pour débutants · +60 participants",
      },
      {
        label: 'Content Creators Day (en préparation)',
        detail: 'Événement prévu en avril 2027 à Porto-Novo · équipe & ambassadeurs',
      },
    ],
  },
  {
    id: 'challenges',
    tag: '04 / I STRUGGLED',
    title: 'THE CHALLENGES',
    accent: '#9a3b4e',
    position: [2.2, -0.5, -2.6],
    items: [
      {
        label: 'Difficultés & responsabilités',
        detail: 'Contraintes financières, problèmes techniques et périodes de doute',
      },
      {
        label: 'Moments personnels difficiles',
        detail: "Des absences et des épreuves traversées avec pudeur",
      },
      {
        label: 'Le message retenu',
        detail:
          '« Grandir ne signifie pas toujours avancer rapidement. Parfois, grandir signifie simplement ne pas abandonner. »',
        isQuote: true,
      },
    ],
  },
];

export const PERSPECTIVES_2027 = [
  'Continuer à progresser en développement informatique',
  'Renforcer mes compétences backend',
  'Faire évoluer mes projets (dont ClassTrack)',
  'Développer la communauté TchatzDev',
  'Faire grandir Content Creators Day (avril 2027 · Porto-Novo)',
  'Poursuivre mon parcours universitaire',
  'Construire une identité professionnelle durable',
];
