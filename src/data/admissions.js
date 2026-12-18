import { CalendarCheck, ClipboardList, MessagesSquare, BadgeCheck } from 'lucide-react';

/** Admission procedure – intro copy and the four official steps (verbatim). */
export const ADMISSION_INTRO = [
  "We believe in building strong connections with everyone in our community, starting with getting to know each other. Our admissions process is simple and clear, designed to give you a taste of what it's like to be part of the AAIS family.",
  'We want you to enjoy the experience, ask questions, and really get to know us.',
];

export const ADMISSION_SIGNOFF = "Welcome to the AAIS community. Let's make this journey together!";

export const ADMISSION_STEPS = [
  {
    id: 'open-house',
    title: 'Parent Open House',
    icon: CalendarCheck,
    tone: 'gold',
    text: 'Join our information‑packed Open House to get all the details you need for your decision.',
  },
  {
    id: 'application',
    title: 'Application Form',
    icon: ClipboardList,
    tone: 'orange',
    text: 'Get your application form from the School Office.',
  },
  {
    id: 'interaction',
    title: 'Diagnostic and Interaction',
    icon: MessagesSquare,
    tone: 'maroon',
    text: 'All prospective students attend a face‑to‑face interaction, along with their parents to meet our Admissions Team. For admission to Grade 3 & above, students must write a diagnostic prior to this interaction.',
  },
  {
    id: 'admission',
    title: 'Admission',
    icon: BadgeCheck,
    tone: 'green',
    text: 'Complete the Admission Process by submission of requisite fees within the specified timeframe.',
  },
];
