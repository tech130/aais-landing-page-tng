import { CAMPUS } from './campus';

/**
 * Admission enquiry form definition – exactly seven fields, in this order,
 * on every AAIS landing page. The form components render from this list.
 */
export const GRADE_OPTIONS = [
  'Not yet in school',
  'Playgroup / Nursery',
  'LKG',
  'UKG',
  ...Array.from({ length: 12 }, (_, i) => `Grade ${i + 1}`),
];

export const CAMPUS_OPTIONS = [CAMPUS.formValue];

/** Preselected on this landing page. */
export const DEFAULT_CAMPUS = CAMPUS.formValue;

export const FORM_FIELDS = [
  { name: 'name', label: 'Name', type: 'text', placeholder: 'Your full name', autoComplete: 'name', maxLength: 80 },
  {
    name: 'phone',
    label: 'Phone Number',
    type: 'tel',
    inputMode: 'tel',
    placeholder: '10-digit mobile number',
    autoComplete: 'tel',
    maxLength: 16,
  },
  {
    name: 'email',
    label: 'Email',
    type: 'email',
    inputMode: 'email',
    placeholder: 'name@example.com',
    autoComplete: 'email',
    maxLength: 120,
  },
  { name: 'city', label: 'City', type: 'text', placeholder: 'e.g. Chennai', autoComplete: 'address-level2', maxLength: 60 },
  { name: 'currentGrade', label: 'Current Grade', type: 'select', placeholder: 'Select current grade', options: GRADE_OPTIONS },
  {
    name: 'currentSchool',
    label: 'Current School',
    type: 'text',
    placeholder: 'School name, or “Not in school yet”',
    autoComplete: 'off',
    maxLength: 120,
  },
  { name: 'campus', label: 'Location', type: 'select', placeholder: 'Select location', options: CAMPUS_OPTIONS },
];
