import { Compass, Earth, HandHeart, Heart, Lightbulb, Puzzle } from 'lucide-react';
import { IMAGES } from './campusImages';

/** The AAIS Core (verbatim). `highlight` segments are emphasised. */
export const CORE_STATEMENT = [
  { text: 'Our curriculum is designed to create ' },
  { text: 'well‑rounded individuals', highlight: true },
  { text: ' who are firmly rooted in an ' },
  { text: 'Indian value system', highlight: true },
  { text: ', while being open to the world. Our students consistently attain remarkable success in both the ' },
  { text: 'Cambridge IGCSE, AS & A Levels', highlight: true },
  { text: '.' },
];

export const CORE_SIGNOFF = 'Welcome to Akshar Arbol, where we are committed to breaking boundaries.';

export const CORE_VALUES = [
  {
    id: 'transformational',
    title: 'Transformational Learning',
    icon: Lightbulb,
    text: "Schools have the power to transform lives. At AI, students are empowered to explore their interests, discover their strengths and pursue their aspirations",
  },
  {
    id: 'future-ready',
    title: 'Future-Ready Preparation',
    icon: Compass,
    text: 'We provide opportunities and space for learners to explore; to prepare for an as yet unclear and ultimately challenging future, characterised by a rapid pace of change.',
  },
  {
    id: 'discovery',
    title: 'Joy of Discovery',
    icon: Heart,
    text: 'Our learners discover the joy of learning, understanding and uncovering themselves in the process. Our educators hold a unified purpose that what we do impacts generations.',
  },
];

/** The AAIS Difference – three core pillars (verbatim). */
export const DIFFERENCE_PILLARS = [
  {
    id: 'inquiry',
    title: 'Inquiry-Led Learning',
    icon: Puzzle,
    ...IMAGES.difference.inquiry,
    text: "Curiosity drives every discovery. We do not just teach subjects. We help children fall in love with questions, exploration, and the joy of finding answers.",
  },
  {
    id: 'connections',
    title: 'Personal Connections',
    icon: HandHeart,
    ...IMAGES.difference.connections,
    text: "In our one‑section school with student‑teacher ratios of 1:12 in Early School, every child is known, seen, and nurtured. We are not just educators. We are partners in each child's journey.",
  },
  {
    id: 'relevance',
    title: 'Real‑World Relevance',
    icon: Earth,
    ...IMAGES.difference.relevance,
    text: 'From mud‑kitchens to MakerSpace, from community field trips to scientific investigations, learning at AAIS is tangible, meaningful & connected to life beyond the classroom.',
  },
];

export const DIFFERENCE_QUOTE =
  'We foster continual learning for all, at all times, building a community where exploration meets excellence, and every child discovers their unique path.';
