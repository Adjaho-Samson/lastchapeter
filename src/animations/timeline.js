/**
 * Séquence narrative des 8 scènes de THE LAST CHAPTER.
 * Les durées sont indicatives et calibrées pour une progression fluide,
 * avec navigation discrète et possibilité de rejouer à tout moment.
 */

export const SCENES = [
  {
    id: 'arrival',
    index: 0,
    shortLabel: '01',
    title: 'THE ARRIVAL',
    duration: 12000,
    universe: '2026',
  },
  {
    id: 'countdown',
    index: 1,
    shortLabel: '02',
    title: 'THE FINAL COUNTDOWN',
    duration: 13000,
    universe: '2026',
  },
  {
    id: 'goodbye2026',
    index: 2,
    shortLabel: '03',
    title: 'GOODBYE 2026',
    duration: 36000,
    universe: '2026',
  },
  {
    id: 'lastChapter',
    index: 3,
    shortLabel: '04',
    title: 'THE LAST CHAPTER',
    duration: 14000,
    universe: '2026',
  },
  {
    id: 'transition',
    index: 4,
    shortLabel: '05',
    title: 'THE TRANSITION',
    duration: 13000,
    universe: 'transition',
  },
  {
    id: 'hello2027',
    index: 5,
    shortLabel: '06',
    title: 'HELLO 2027',
    duration: 24000,
    universe: '2027',
  },
  {
    id: 'nextChapter',
    index: 6,
    shortLabel: '07',
    title: 'YOUR NEXT CHAPTER',
    duration: 0, // scène interactive : l'utilisateur avance quand il est prêt
    universe: '2027',
  },
  {
    id: 'finale',
    index: 7,
    shortLabel: '08',
    title: 'SIGNED TCHATZDEV',
    duration: 0, // écran final avec Replay / Partager
    universe: '2027',
  },
];

export const TOTAL_SCENES = SCENES.length;
