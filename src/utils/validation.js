import { CAMPUS_OPTIONS, DEFAULT_CAMPUS, GRADE_OPTIONS } from '../data/formOptions';

/** The seven enquiry fields. Location starts on this landing page's location. */
export const INITIAL_ENQUIRY = {
  name: '',
  phone: '',
  email: '',
  city: '',
  currentGrade: '',
  currentSchool: '',
  campus: DEFAULT_CAMPUS,
};

export const FIELD_ORDER = Object.keys(INITIAL_ENQUIRY);

/** Strip spaces, dashes, brackets and dots that people type into phone numbers. */
const compactPhone = (value) => value.replace(/[\s\-().]/g, '');

/**
 * Indian mobile number: 10 digits starting 6-9, optionally prefixed with
 * +91, 91 or 0.
 */
export const INDIAN_MOBILE = /^(?:\+?91|0)?[6-9]\d{9}$/;

/** Pragmatic email check: local@domain.tld, no spaces, a TLD of 2+ letters. */
const EMAIL = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

/** Letters (any script) plus the punctuation found in names and places. */
const NAME_LIKE = /^[\p{L}][\p{L}\p{M}\s.'’&,()-]*$/u;

/** Normalise a valid Indian mobile number to +91XXXXXXXXXX for the API. */
export function normalisePhone(value) {
  const digits = compactPhone(value).replace(/^\+?91(?=\d{10}$)|^0(?=\d{10}$)/, '');
  return `+91${digits}`;
}

/** Validate one field. Returns an error message, or '' when valid. */
export function validateField(name, values) {
  const value = (values[name] ?? '').trim();

  switch (name) {
    case 'name':
      if (!value) return 'Please enter your name.';
      if (value.length < 2 || !NAME_LIKE.test(value)) return 'Enter a valid name.';
      return '';
    case 'phone':
      if (!value) return 'Please enter a mobile number.';
      if (!INDIAN_MOBILE.test(compactPhone(value))) return 'Enter a valid 10-digit Indian mobile number.';
      return '';
    case 'email':
      if (!value) return 'Please enter an email address.';
      if (!EMAIL.test(value)) return 'Enter a valid email, e.g. name@example.com.';
      return '';
    case 'city':
      if (!value) return 'Please enter your city.';
      if (value.length < 2 || !NAME_LIKE.test(value)) return 'Enter a valid city name.';
      return '';
    case 'currentGrade':
      if (!GRADE_OPTIONS.includes(value)) return 'Please select the current grade.';
      return '';
    case 'currentSchool':
      if (!value) return 'Please enter the current school.';
      if (value.length < 2) return 'Enter the full school name.';
      return '';
    case 'campus':
      if (!CAMPUS_OPTIONS.includes(value)) return 'Please choose a location.';
      return '';
    default:
      return '';
  }
}

export function validateEnquiry(values) {
  return FIELD_ORDER.reduce((errors, name) => {
    const message = validateField(name, values);
    if (message) errors[name] = message;
    return errors;
  }, {});
}
