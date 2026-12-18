import { BookOpen, Earth, Leaf, Palette, Trophy, Wrench } from 'lucide-react';

/** Life at AAIS – six areas, verbatim descriptions from the official site. */
export const LIFE_INTRO =
  'Beyond classrooms, we cultivate a vibrant environment where arts, sports, and innovation thrive alongside academics.';

export const LIFE_AREAS = [
  {
    id: 'arts',
    icon: Palette,
    title: 'Performing Arts',
    label: 'Performing & Visual Arts',
    text: 'Through music, theatre and visual arts, students are encouraged to explore their creative potential, express themselves and discover their artistic interests.',
  },
  {
    id: 'sports',
    icon: Trophy,
    title: 'Sports Excellence',
    label: 'Sports & Physical Education',
    text: ' Physical education fosters fitness, resilience, teamwork and sportsmanship through age-appropriate activities, supported by access to a football turf and outdoor spaces.',
  },
  {
    id: 'maker',
    icon: Wrench,
    title: 'MakerSpace',
    label: 'Maker Spaces & Innovation Labs',
    text: ' The MakerSpace encourages curiosity, creativity and critical thinking. Students engage in hands-on experiences, experimenting with ideas and finding solutions to real-world challenges.',
  },
  {
    id: 'sustainability',
    icon: Leaf,
    title: 'Sustainability',
    label: 'Sustainability & Service',
    text: 'Through sustainability initiatives and community engagement, students develop environmental awareness, social responsibility and an understanding of the impact of their actions.',
  },
  {
    id: 'library',
    icon: BookOpen,
    title: 'Library & Media',
    label: 'Library & Reading Culture',
    text: ' The library provides a space for discovery, reflection and exploration, encouraging students to read widely, pursue their interests and deepen their understanding.',
  },
  {
    id: 'citizenship',
    icon: Earth,
    title: 'Citizenship',
    label: 'Character & Global Citizenship',
    text: 'Students develop self-awareness, empathy and respect for diverse perspectives, growing into responsible global citizens who act with purpose.',
  },
];
