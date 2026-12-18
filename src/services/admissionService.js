import { name as projectName } from '../../package.json';
import { normalisePhone } from '../utils/validation';

/**
 * Admission enquiry API client.
 *
 * STATUS: PENDING INTEGRATION. No authorised endpoint has been supplied.
 * The live school site posts to a Google Sheets script; this project
 * deliberately does NOT connect to it, or to any CRM, without authorisation.
 *
 * Configure with VITE_ENQUIRY_API_URL (see .env.example). Until it is set,
 * submitEnquiry() rejects with code 'NOT_CONFIGURED' so the form can tell
 * the parent the truth instead of showing a fake success.
 *
 * Request contract (POST, JSON):
 * {
 *   "name": "Priya Raman",
 *   "phone": "+919876543210",
 *   "email": "parent@example.com",
 *   "city": "Chennai",
 *   "currentGrade": "Grade 4",
 *   "currentSchool": "Example School",
 *   "campus": "ECR" | "T.Nagar",
 *   "source": "<project name>",
 *   "formLocation": "hero" | "contact",
 *   "pageUrl": "https://…",
 *   "submittedAt": "2026-11-16T06:30:00.000Z"
 * }
 * Expected response: any 2xx status means accepted; anything else is a failure.
 */

const API_URL = (import.meta.env.VITE_ENQUIRY_API_URL ?? '').trim();
const TIMEOUT_MS = Number(import.meta.env.VITE_ENQUIRY_TIMEOUT_MS) || 15000;

export class EnquiryError extends Error {
  constructor(code, message) {
    super(message);
    this.name = 'EnquiryError';
    this.code = code; // 'NOT_CONFIGURED' | 'NETWORK' | 'TIMEOUT' | 'SERVER'
  }
}

export const isEnquiryApiConfigured = () => API_URL.length > 0;

export function buildEnquiryPayload(values, formLocation) {
  return {
    name: values.name.trim(),
    phone: normalisePhone(values.phone),
    email: values.email.trim().toLowerCase(),
    city: values.city.trim(),
    currentGrade: values.currentGrade,
    currentSchool: values.currentSchool.trim(),
    campus: values.campus,
    source: projectName,
    formLocation,
    pageUrl: typeof window !== 'undefined' ? window.location.href : '',
    submittedAt: new Date().toISOString(),
  };
}

export async function submitEnquiry(payload) {
  if (!isEnquiryApiConfigured()) {
    throw new EnquiryError('NOT_CONFIGURED', 'The enquiry service has not been connected yet.');
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new EnquiryError('SERVER', `The server responded with status ${response.status}.`);
    }

    const contentType = response.headers.get('content-type') ?? '';
    return contentType.includes('application/json') ? await response.json() : {};
  } catch (error) {
    if (error instanceof EnquiryError) throw error;
    if (error.name === 'AbortError') throw new EnquiryError('TIMEOUT', 'The request took too long.');
    throw new EnquiryError('NETWORK', 'We could not reach the enquiry service.');
  } finally {
    clearTimeout(timer);
  }
}
