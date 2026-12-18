import { useRef, useState } from 'react';
import { buildEnquiryPayload, EnquiryError, submitEnquiry } from '../services/admissionService';
import { FIELD_ORDER, INITIAL_ENQUIRY, validateEnquiry, validateField } from '../utils/validation';

const FAILURE_MESSAGES = {
  NOT_CONFIGURED: {
    tone: 'info',
    title: 'Online enquiries are not connected yet.',
    text: 'Your details have not been sent. Please call or WhatsApp our admissions team and we will help you right away.',
  },
  TIMEOUT: {
    tone: 'error',
    title: 'This is taking longer than expected.',
    text: 'Your enquiry may not have been sent. Please try again, or call us.',
  },
  NETWORK: {
    tone: 'error',
    title: 'We could not send your enquiry.',
    text: 'Please check your connection and try again, or call us.',
  },
  SERVER: {
    tone: 'error',
    title: 'Something went wrong on our side.',
    text: 'Please try again in a moment, or call us.',
  },
};

/**
 * All admission-form behaviour, independent of how the form looks:
 * values, inline validation, focus management, loading / success / failure
 * states and the duplicate-submission guard. The same logic drives every
 * AAIS landing page; each design supplies its own markup and styles.
 *
 * `formLocation` ("hero" | "contact") prefixes field ids so two forms can
 * share a page, and is sent with the payload.
 */
export function useAdmissionForm(formLocation) {
  const [values, setValues] = useState(INITIAL_ENQUIRY);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | failed
  const [failure, setFailure] = useState(null);
  const submittingRef = useRef(false);
  const formRef = useRef(null);

  const isSubmitting = status === 'submitting';

  const updateField = (name, value) => {
    const next = { ...values, [name]: value };
    setValues(next);
    if (failure) setFailure(null);
    // Once a field has been visited, re-validate as the person types so errors clear promptly.
    if (touched[name] || errors[name]) {
      setErrors((current) => ({ ...current, [name]: validateField(name, next) }));
    }
  };

  const handleBlur = (name) => {
    setTouched((current) => ({ ...current, [name]: true }));
    setErrors((current) => ({ ...current, [name]: validateField(name, values) }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submittingRef.current) return; // duplicate-submission guard

    const nextErrors = validateEnquiry(values);
    setErrors(nextErrors);
    setTouched(Object.fromEntries(FIELD_ORDER.map((name) => [name, true])));

    const firstInvalid = FIELD_ORDER.find((name) => nextErrors[name]);
    if (firstInvalid) {
      formRef.current?.querySelector(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    submittingRef.current = true;
    setStatus('submitting');
    setFailure(null);

    try {
      await submitEnquiry(buildEnquiryPayload(values, formLocation));
      setStatus('success');
    } catch (error) {
      const code = error instanceof EnquiryError ? error.code : 'NETWORK';
      setFailure(FAILURE_MESSAGES[code] ?? FAILURE_MESSAGES.NETWORK);
      setStatus('failed');
    } finally {
      submittingRef.current = false;
    }
  };

  const reset = () => {
    setValues(INITIAL_ENQUIRY);
    setErrors({});
    setTouched({});
    setFailure(null);
    setStatus('idle');
  };

  /** Props for one field's control, keyed by the names in FORM_FIELDS. */
  const fieldProps = (name) => ({
    id: `${formLocation}-${name}`,
    name,
    value: values[name],
    error: touched[name] ? (errors[name] ?? '') : '',
    onChange: (event) => updateField(name, event.target.value),
    onBlur: () => handleBlur(name),
    disabled: isSubmitting,
  });

  return { formRef, fieldProps, handleSubmit, reset, status, isSubmitting, failure };
}
