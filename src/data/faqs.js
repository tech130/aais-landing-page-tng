import { CAMPUS } from './campus';

/**
 * Frequently Asked Questions – verbatim answers from the official site.
 * Answers are arrays of content blocks so tables render as real <table>s.
 *   { type: 'p', text }
 *   { type: 'table', title?, caption, head: [], rows: [[]] }
 *   { type: 'list', title?, items: [] }
 *   { type: 'note', text }
 */
const campusCurriculum = CAMPUS.curriculum.map((row) => `${row.grades}: ${row.programme}`);

export const FAQS = [
  {
    id: 'curriculum',
    question: 'Which board/curriculum does AAIS offer in T. Nagar?',
    answer: [
      { type: 'list', title: `At the ${CAMPUS.name}`, items: campusCurriculum },
      {
        type: 'table',
        title: 'Across both AAIS locations',
        caption: 'Curriculum by location and grade',
        head: ['Location', 'Grades', 'Programme'],
        rows: [
          ['T. Nagar & ECR', 'Toddler to Grade 5', 'IB Primary Years Programme (PYP)'],
          ['T. Nagar & ECR', 'Grade 6 to Grade 10', 'Cambridge Lower Secondary & IGCSE'],
          ['T. Nagar', 'Grade 11 & 12', 'Cambridge AS/A'],
          ['ECR', 'Grade 11 & 12', 'IB Diploma Programme (DP)'],
        ],
      },
      {
        type: 'list',
        title: 'Age Eligibility (As on June 1 of admission year)',
        items: ['Toddler: 2 years', 'ELC 1: 3 years', 'ELC 2: 4 years', 'ELC 3: 5 years'],
      },
    ],
  },
  {
    id: 'grades',
    question: 'Which grades are offered at AAIS?',
    answer: [
      {
        type: 'p',
        text: "We are a complete K‑12 school across both locations, T. Nagar and ECR. As Chennai's first IB PYP school, we've been at this for over 15 years.",
      },
    ],
  },
  {
    id: 'after-school',
    question: 'Are there After-School Programs?',
    answer: [
      {
        type: 'p',
        text: 'Yes! We offer a variety of after‑school activities at both locations. Details are shared at the start of each academic year.',
      },
    ],
  },
  {
    id: 'timings',
    question: 'What are the school timings?',
    answer: [
      {
        type: 'table',
        caption: 'School timings by grade',
        head: ['Grade', 'Timings'],
        rows: [
          ['Toddler', '9:15 AM to 12:30 PM'],
          ['ELC 1', '9:15 AM to 12:30 PM*'],
          ['ELC 2', '9:00 AM to 3:00 PM*'],
          ['ELC 3', '8:15 AM to 3:00 PM'],
          ['Grades 1 to 5', '8:10 AM to 3:00 PM'],
          ['Grades 6 to 12', '8:10 AM to 3:00 PM'],
        ],
      },
      {
        type: 'note',
        text: '* Extended hours available for Toddler & ELC 1 at no extra cost if an older sibling is enrolled full-day.',
      },
      {
        type: 'list',
        items: [
          'Toddler to Grade 5: Monday to Friday',
          'Grades 6 to 12: Monday to Friday + one Saturday a month (for sports and house competitions)',
        ],
      },
    ],
  },
  {
    id: 'sports',
    question: 'What sports are available?',
    answer: [
      {
        type: 'p',
        text: 'Our PE programme builds balance, endurance, strength, flexibility, coordination, and teamwork. Students have access to Cricket, Futsal, Football, and Badminton.',
      },
    ],
  },
  {
    id: 'co-curricular',
    question: 'What co‑curricular activities do you offer?',
    answer: [
      {
        type: 'p',
        text: 'Performing Arts (Music, Theatre), Visual Arts, and Physical Education are built into the timetable from ELC 1 to Grade 8. From Grade 9, students can choose Art & Design, Visual Arts, or Sports as formal courses.',
      },
    ],
  },
  {
    id: 'uniform',
    question: 'Is there a school uniform?',
    answer: [
      {
        type: 'p',
        text: "Yes, and we have put thought into it. Our uniform is simple, comfortable and gender-neutral, designed in collaboration with our senior students and a leading fashion brand.",
      },
      {
        type: 'p',
        text: 'Students wear the green-and-grey uniform on regular school days and the orange-and-grey or sports house uniform on PE days. Early Learning Centre students wear the uniform approximately three days a week, while older students wear it daily and when representing the school.',
      },
    ],
  },
];
