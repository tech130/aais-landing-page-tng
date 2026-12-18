import { Award, FlaskConical, GraduationCap, Leaf, MapPinned, Sparkles, Theater, Trophy } from 'lucide-react';

/**
 * T. Nagar location facts and copy that make this landing page location-specific.
 * Source: https://akshararbolschool.in/ (retrieved 16 Nov 2026).
 * Photo choices for this location live in ./campusImages.js.
 */

const mapsSearch = (query) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
const mapsEmbed = (query) => `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;

const MAP_QUERY = 'Akshar Arbol International School, 7/2, Chari Street, T. Nagar, Chennai, Tamil Nadu 600017';

export const CAMPUS = {
  id: 'tnagar',
  name: 'T. Nagar',
  shortName: 'T. Nagar',
  /** Heading above the footer map. */
  findUs: 'Find us @T. Nagar',
  /** Value preselected in, and sent by, the admission form. */
  formValue: 'T. Nagar',
  locality: 'T. Nagar, Chennai',
  grades: 'Toddler to Grade 12',
  address: '7/2, Chari St, T. Nagar, Chennai, Tamil Nadu 600017.',
  /** Campus line (contact section of the official site). */
  phone: { display: '+91 73059 72752', tel: '+917305972752' },
  /** T. Nagar admissions line (top bar of the official site). */
  admissions: { display: '+91 73059 72752', tel: '+917305972752' },
  mapUrl: mapsSearch(MAP_QUERY),
  mapEmbedUrl: mapsEmbed(MAP_QUERY),
  pathways: 'IB PYP · Cambridge IGCSE · Cambridge AS & A Levels',
  since: '2011',
  sinceLabel: 'Established',
  description:
    'Located in T. Nagar, our K‑12 school is where the AAIS story began. A heritage campus with sunlit classrooms and open play spaces, established in 2011.',
  highlights: [
    { label: 'Heritage Campus', icon: Leaf },
    { label: '250-seat Performance Venue', icon: Theater },
    { label: 'MakerSpace & Science Labs', icon: FlaskConical },
    { label: 'Sports Facilities', icon: Trophy },
  ],
  /** Curriculum at this campus (official FAQ table). */
  curriculum: [
    { grades: 'Toddler to Grade 5', programme: 'IB Primary Years Programme (PYP)' },
    { grades: 'Grade 6 to Grade 10', programme: 'Cambridge Lower Secondary & IGCSE' },
    { grades: 'Grade 11 & 12', programme: 'Cambridge AS & A Levels' },
  ],
  /** Senior School differs by location: Cambridge AS/A at T. Nagar, IB DP at ECR. */
  senior: {
    programme: 'Cambridge AS & A Levels',
    points: ['Cambridge AS & A Levels', 'Career Counselling', 'University Guidance'],
    curriculum: 'Cambridge AS & A Levels',
    note: 'IB Diploma Programme is offered at our ECR location.',
  },
};

export const SISTER_CAMPUS = {
  name: 'ECR',
  address: 'Bethel Nagar North 9th Street, Injambakkam, Chennai 600115.',
  phone: { display: '+91 75500 33275', tel: '+917550033275' },
  note: 'K‑12 ECR campus with IB Diploma Programme, inaugurated in 2018.',
};

/** Official hero slider lines, with T. Nagar context. */
export const HERO = {
  eyebrow: 'T. Nagar · Chennai',
  slides: [
    {
      id: 'joy',
      title: ['Where Learning', 'Meets'],
      accent: 'Joy',
      text: 'A nurturing space where children discover their potential.',
      cta: { label: 'Explore Academics', href: '#academics' },
    },
    {
      id: 'leaders',
      title: ['Shaping Future'],
      accent: 'Leaders',
      text: 'World-class education with global recognition.',
      cta: { label: 'Discover More', href: '#about' },
    },
    {
      id: 'journey',
      title: ['Begin Your Journey'],
      accent: 'Today',
      text: "Limited seats available. Secure your child's future now.",
      cta: { label: 'Apply Now', href: '#enquiry' },
    },
  ],
};

/** Verified highlights for this campus. */
export const HIGHLIGHTS = [
  { icon: GraduationCap, title: 'IB World School', text: 'IB Primary Years Programme and Cambridge AS & A Levels at one location.' },
  { icon: Award, title: 'Cambridge International', text: 'Cambridge Lower Secondary and IGCSE for Grades 6 to 10.' },
  { icon: Sparkles, title: 'Toddler to Grade 12', text: 'A complete K‑12 school with 1:12 ratios in the Early School.' },
  { icon: MapPinned, title: 'T. Nagar, Chennai', text: 'Heritage campus where the AAIS story began in 2011.' },
];
