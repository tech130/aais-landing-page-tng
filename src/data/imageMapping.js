/**
 * Image pool – T. Nagar.
 *
 * Every photograph this project may use, what it shows and which campus it
 * belongs to. Original, unmodified files are copied to public/images by
 * `npm run images`. Which photo fills which slot of the design is decided in
 * ./campusImages.js.
 *
 * Campus attribution follows the file names on the live AAIS site
 * ("ecr 1.jpg", "ecr main.jpg" …). Photos without a campus in their original
 * name are treated as shared school images. T. Nagar-only photographs are
 * deliberately NOT part of this project. CONFIRM attribution with the school.
 */

/** Photo used for the social-sharing (Open Graph) image. */
export const OG_IMAGE_FILE = 'akshar-arbol-t-nagar-school-campus-chennai';

export const PHOTOS = {
  // ECR location -------------------------------------------------------------
  campus: {
    file: 'akshar-arbol-t-nagar-school-campus-chennai',
    source: 'campus-tng',
    campus: 'T. Nagar',
    alt: 'The red-brick T. Nagar location of Akshar Arbol International School on Chari Street, Chennai.',
  },
  scienceLab: {
    file: 'ecr-student-science-lab-experiment',
    source: 'science-lab-experiment',
    campus: 'T. Nagar',
    alt: 'A senior student in the green AAIS uniform carefully pours a liquid during a science lab experiment.',
  },
  studentLaptop: {
    file: 'ecr-student-learning-laptop-classroom',
    source: 'student-laptop-classroom',
    campus: 'T. Nagar',
    alt: 'A student in glasses concentrates on his laptop in a colourful classroom.',
  },
  diningHall: {
    file: 'ecr-school-students-dining-hall-lunch',
    source: 'dining-hall-lunch',
    campus: 'ECR',
    alt: 'Students collect lunch from the kitchen staff at the school dining counter.',
  },
  // Shared school images -------------------------------------------------------
  studentWriting: {
    file: 'aais-student-writing-classroom',
    source: 'hero-student-writing',
    campus: 'Shared',
    alt: 'A young AAIS student in the orange uniform smiles thoughtfully, pencil to her chin, beside a classroom writing checklist.',
  },
  circleTime: {
    file: 'aais-early-years-circle-time',
    source: 'circle-time-early-years',
    campus: 'Shared',
    alt: 'Young students sit in a circle with their teacher during a classroom activity.',
  },
  studentsLaughing: {
    file: 'aais-students-laughing-school-friends',
    source: 'students-laughing-house-colours',
    campus: 'Shared',
    alt: 'Students in house-colour sports jerseys share a laugh together at school.',
  },
  studentsOnSteps: {
    file: 'aais-students-amphitheatre-assembly',
    source: 'assembly-amphitheatre-steps',
    campus: 'Shared',
    alt: 'Students gather in rows on the school amphitheatre steps during assembly.',
  },
  ropeTunnel: {
    file: 'aais-early-years-student-rope-tunnel-play',
    source: 'early-years-rope-tunnel',
    campus: 'Shared',
    alt: 'A toddler in an orange T-shirt crawls through a rope tunnel in the outdoor play area.',
  },
  studentFootball: {
    file: 'aais-student-football-school-sports',
    source: 'student-football',
    campus: 'Shared',
    alt: 'A primary student in the green uniform poses confidently with one foot on a football.',
  },
  studentReading: {
    file: 'aais-student-reading-school-tunnel',
    source: 'student-reading-tunnel',
    campus: 'Shared',
    alt: 'A smiling student reads her notebook while sitting inside a sculpted concrete tunnel.',
  },
  studentMicroscope: {
    file: 'aais-student-microscope-school-science-lab',
    source: 'student-microscope',
    campus: 'Shared',
    alt: 'A senior student adjusts the focus of a microscope in the science laboratory.',
  },
  nightView: {
    file: 'aais-night-view',
    source: 'assets/images',
    campus: 'T. Nagar',
    alt: 'Night view of the T. Nagar campus',
  },
  dayView: {
    file: 'aais-day-view',
    source: 'assets/images',
    campus: 'T. Nagar',
    alt: 'Day view of the T. Nagar campus',
  },
  founder: {
    file: 'akshar-arbol-founder-sri-r-subramanian',
    source: 'founder-sri-r-subramanian',
    campus: 'Shared',
    alt: 'Portrait of the founder, Sri R. Subramanian, beside the Sanskrit motto “Yad bhavam tad bhavati. You become what you believe”.',
  },
};
