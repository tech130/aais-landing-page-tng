import { Backpack, Compass, GraduationCap, Sprout } from 'lucide-react';
import { CAMPUS } from './campus';
import { IMAGES } from './campusImages';

/**
 * Stages of Excellence.
 * Titles, ages, descriptions, points and grades are verbatim from the
 * official site. The `curriculum` line comes from the official FAQ table for
 * THIS campus; the Senior School stage is campus-specific (see campus.js).
 */
export const PROGRAMMES = [
  {
    id: 'early-years',
    title: 'Early School',
    programme: 'Headstart Programme',
    age: '2 to 5',
    icon: Sprout,
    ...IMAGES.stages.earlyYears,
    description:
      'Nurturing young minds through our Headstart Programme, where children thrive in a caring and supportive environment designed to foster their growth and development..',
    points: ['Celebrate Uniqueness', 'Independence & Empowerment', 'Strong Bonds & Close Connections'],
    curriculum: CAMPUS.curriculum[0].programme,
    grades: ['Nursery', 'LKG', 'UKG'],
    gradeRange: 'Toddler to ELC 3',
  },
  {
    id: 'primary',
    title: 'Primary School',
    programme: 'Launch Programme',
    age: '6 to 10',
    icon: Backpack,
    ...IMAGES.stages.primary,
    description:
      'Inspiring curiosity and inquiry. Our rigorous curriculum challenges students to think critically, question, analyse, and solve problems.',
    points: ['Warm & Intimate Environment', 'Versatile Learning Approach', 'Strengthened Foundations'],
    curriculum: CAMPUS.curriculum[0].programme,
    grades: ['Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5'],
    gradeRange: 'Grades 1 to 5',
  },
  {
    id: 'secondary',
    title: 'Secondary School',
    programme: 'Middle Years Programme',
    age: '11 to 16',
    icon: Compass,
    ...IMAGES.stages.secondary,
    description:
      'A transitional phase focusing on holistic development and preparing students for the rigors of senior school academics and life skills.',
    points: ['Critical Thinking', 'Subject Specialization', 'Holistic Growth'],
    curriculum: CAMPUS.curriculum[1].programme,
    grades: ['Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10'],
    gradeRange: 'Grades 6 to 10',
  },
  {
    id: 'senior',
    title: 'Senior School',
    programme: CAMPUS.senior.programme,
    age: '16 to 19',
    icon: GraduationCap,
    ...IMAGES.stages.senior,
    description:
      'World-class finishing programmes preparing students for university success and beyond with global recognition.',
    points: CAMPUS.senior.points,
    curriculum: CAMPUS.senior.curriculum,
    note: CAMPUS.senior.note,
    grades: ['Grade 11', 'Grade 12'],
    gradeRange: 'Grades 11 to 12',
  },
];
