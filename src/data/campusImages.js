import { PHOTOS } from './imageMapping';

/**
 * Photo chosen for each image slot of Design B – T. Nagar.
 * `focal` is the CSS object-position that keeps the subject in frame.
 *
 * ┌───────────────────────────┬──────────────────────────────────────────────┐
 * │ Slot                      │ Photograph (campus)                          │
 * ├───────────────────────────┼──────────────────────────────────────────────┤
 * │ Hero slides               │ campus (T. Nagar) · lab (T. Nagar) · laptop (T. Nagar) │
 * │ Founder                   │ founder card                                 │
 * │ Stages of Excellence      │ T. Nagar early years · play · assembly · library  │
 * │ AAIS Difference            │ writing · dining · circle-time          │
 * │ Gallery                   │ laptop, lab, dining · rope · football ·│
 * │                           │ laughing                                     │
 * │ Voices backdrop           │ laughing                                     │
 * │ Reel covers               │ football · rope · laughing · reading · micro │
 * │ Campus                    │ amphitheatre assembly                        │
 * └───────────────────────────┴──────────────────────────────────────────────┘
 */
export const IMAGES = {
  heroSlides: [
    { image: PHOTOS.campus, focal: '70% 50%' },
    {
      image: {
        publicPath: 'aais-night-view.PNG',
        width: 1179,
        height: 895,
        alt: PHOTOS.nightView.alt,
      },
      focal: '70% 50%',
    },
    {
      image: {
        publicPath: 'aais-day-view.PNG',
        width: 1179,
        height: 874,
        alt: PHOTOS.dayView.alt,
      },
      focal: '70% 50%',
    },
  ],
  founder: PHOTOS.founder,
  stages: {
    earlyYears: {
      image: {
        publicPath: 'toddler/aais-playing.jpg',
        width: 6720,
        height: 4480,
        alt: 'Young children play together around colourful play equipment at the T. Nagar campus.',
      },
      focal: '50% 50%',
    },
    primary: {
      image: {
        publicPath: 'toddler/aais-child.jpg',
        width: 6720,
        height: 4480,
        alt: 'A young student in an orange uniform plays beside indoor playground equipment at the T. Nagar campus.',
      },
      focal: '50% 35%',
    },
    secondary: {
      image: {
        publicPath: 'secondary/Copy of 22_A10A9287.jpg',
        width: 6720,
        height: 4480,
        alt: 'Students gather for an event beneath the covered assembly area at the T. Nagar campus.',
      },
      focal: '50% 50%',
    },
    senior: {
      image: {
        publicPath: 'senior/391_A10A9796.jpg',
        width: 6720,
        height: 4480,
        alt: 'A senior student selects a book from the T. Nagar campus library shelves.',
      },
      focal: '70% 40%',
    },
  },
  difference: {
    inquiry: { image: PHOTOS.studentMicroscope, focal: '62% 25%' },
    connections: {
      image: {
        publicPath: 'toddler/aais-early-years-student-rope-tunnel-play.png',
        width: 1769,
        height: 2359,
        alt: 'A young child in an orange shirt climbs through a rope play tunnel at school.',
      },
      focal: '50% 45%',
    },
    relevance: { image: PHOTOS.studentFootball, focal: '50% 45%' },
  },
  gallery: [
    { image: PHOTOS.campus, focal: '50% 50%', category: 'Campus' },
    {
      image: {
        publicPath: 'senior/532_A10A9972.jpg',
        width: 6720,
        height: 4480,
        alt: 'Students take part in a senior school learning activity.',
      },
      focal: '45% 40%',
      category: 'Learning',
    },
    {
      image: {
        publicPath: 'toddler/aais-listening.jpg',
        width: 6720,
        height: 4480,
        alt: 'A student listens during a classroom activity.',
      },
      focal: '35% 40%',
      category: 'Learning',
    },
    {
      image: {
        publicPath: 'secondary/Copy of 581_A10A0039.jpg',
        width: 6720,
        height: 4480,
        alt: 'Students spend time together at school.',
      },
      focal: '70% 50%',
      category: 'School Life',
    },
    { image: PHOTOS.studentWriting, focal: '62% 25%', category: 'Learning' },
    {
      image: {
        publicPath: 'toddler/aais-playing.jpg',
        width: 6720,
        height: 4480,
        alt: 'Young children play during their school day.',
      },
      focal: '50% 45%',
      category: 'School Life',
    },
    { image: PHOTOS.studentsLaughing, focal: '55% 40%', category: 'School Life' },
    { image: PHOTOS.ropeTunnel, focal: '45% 42%', category: 'Play & Sports' },
    { image: PHOTOS.studentFootball, focal: '50% 22%', category: 'Play & Sports' },
    { image: PHOTOS.studentReading, focal: '40% 40%', category: 'Learning' },
    { image: PHOTOS.studentMicroscope, focal: '62% 40%', category: 'Learning' },
    { image: PHOTOS.founder, focal: '50% 35%', category: 'School Life' },
    {
      image: {
        publicPath: 'aais-night-view.PNG',
        width: 1179,
        height: 895,
        alt: PHOTOS.nightView.alt,
      },
      focal: '50% 50%',
      category: 'Campus',
    },
    {
      image: {
        publicPath: 'aais-day-view.PNG',
        width: 1179,
        height: 874,
        alt: PHOTOS.dayView.alt,
      },
      focal: '50% 50%',
      category: 'Campus',
    },
    ...[
      ['toddler/aais-child.jpg', 6720, 4480],
      ['toddler/aais-student-writing-classroom-with-mam.jpg', 6720, 4480],
      ['secondary/Copy of 22_A10A9287.jpg', 6720, 4480],
      ['senior/391_A10A9796.jpg', 6720, 4480],
      ['senior/Copy of 117_A10A9408.jpg', 6720, 4480],
      ['senior/Copy of 132_A10A9432.jpg', 6720, 4480],
      ['senior/Copy of 581_A10A0039.jpg', 6720, 4480],
      ['Copy of IMG_0329.PNG', 1179, 821],
      ['Copy of IMG_0332.PNG', 1179, 773],
      ['Copy of IMG_0333.PNG', 1179, 793],
      ['Copy of IMG_0334.PNG', 1179, 1388],
      ['Copy of IMG_0335.PNG', 1179, 1761],
      ['Copy of IMG_0336.PNG', 1179, 776],
      ['Copy of IMG_0337.PNG', 1179, 779],
    ].map(([publicPath, width, height]) => ({
      image: {
        publicPath,
        width,
        height,
        alt: `School life photograph: ${publicPath.split('/').pop().replace(/\.[^.]+$/, '').replaceAll('_', ' ')}.`,
      },
      focal: '50% 50%',
      category: publicPath.startsWith('toddler/')
        ? 'Early School'
        : publicPath.startsWith('secondary/')
          ? 'Secondary School'
          : publicPath.startsWith('senior/')
            ? 'Senior School'
            : 'School Life',
    })),
  ],
  voicesBackdrop: {
    image: {
      publicPath: 'toddler/aais-listening.jpg',
      width: 6720,
      height: 4480,
      alt: 'A young student listens attentively during a classroom activity.',
    },
    focal: '50% 40%',
  },
  reelCovers: [
    { image: PHOTOS.studentFootball, focal: '50% 30%' },
    { image: PHOTOS.ropeTunnel, focal: '45% 45%' },
    { image: PHOTOS.studentsLaughing, focal: '52% 40%' },
    { image: PHOTOS.studentReading, focal: '40% 40%' },
    { image: PHOTOS.studentMicroscope, focal: '62% 40%' },
  ],
  campus: {
    image: {
      publicPath: 'back-side-aais.PNG',
      width: 1179,
      height: 821,
      alt: 'View of the Akshar Arbol International School campus in T. Nagar, Chennai.',
    },
    focal: '50% 50%',
  },
};
