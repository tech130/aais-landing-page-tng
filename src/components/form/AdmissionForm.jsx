import { AlertCircle, CheckCircle2, Info, LoaderCircle, Phone, Send } from 'lucide-react';
import { CAMPUS } from '../../data/campus';
import { FORM_FIELDS } from '../../data/formOptions';
import { WHATSAPP } from '../../data/siteContent';
import { useAdmissionForm } from '../../hooks/useAdmissionForm';
import { WhatsAppIcon } from '../common/BrandIcons';
import FormField from './FormField';
import styles from './AdmissionForm.module.css';

/**
 * Admission enquiry form – the same seven fields, in the same order, on
 * every AAIS landing page: Name, Phone Number, Email, City, Current Grade,
 * Current School, Campus (preselected to this page's campus).
 *
 * Behaviour comes from useAdmissionForm; this file is only Design B's look:
 * square controls laid out on a grid that also holds the submit button.
 * variant: 'bar' (wide strip across the hero) | 'card' (contact section)
 */
export default function AdmissionForm({ formLocation, variant = 'bar', headingId }) {
  const { formRef, fieldProps, handleSubmit, reset, status, isSubmitting, failure } = useAdmissionForm(formLocation);

  if (status === 'success') {
    return (
      <div className={styles.success} role="status" aria-live="polite">
        <CheckCircle2 className={styles.successIcon} aria-hidden="true" />
        <p className={styles.successTitle}>Thank you for your enquiry</p>
        <p>Our admissions team will get in touch with you shortly.</p>
        <button type="button" className={styles.textButton} onClick={reset}>
          Submit another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      className={`${styles.form} ${styles[variant]}`}
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby={headingId}
      aria-busy={isSubmitting}
    >
      <div className={styles.grid}>
        {FORM_FIELDS.map((field) => {
          const fixedPopupLocation = variant === 'popup' && field.name === 'campus';
          const formField = fixedPopupLocation
            ? { ...field, type: 'text', placeholder: '', readOnly: true }
            : field;

          return (
            <FormField
              key={field.name}
              field={formField}
              styles={styles}
              {...fieldProps(field.name)}
            />
          );
        })}
        <div className={styles.submitCell}>
          <button type="submit" className={styles.submit} disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <LoaderCircle className={styles.spinner} aria-hidden="true" />
                Sending…
              </>
            ) : (
              <>
                Submit Enquiry
                <Send aria-hidden="true" />
              </>
            )}
          </button>
        </div>
      </div>

      <div aria-live="polite" className={styles.live}>
        {failure && (
          <div className={`${styles.notice} ${styles[failure.tone]}`} role={failure.tone === 'error' ? 'alert' : 'status'}>
            {failure.tone === 'error' ? <AlertCircle aria-hidden="true" /> : <Info aria-hidden="true" />}
            <div>
              <p className={styles.noticeTitle}>{failure.title}</p>
              <p>{failure.text}</p>
              <p className={styles.noticeLinks}>
                <a href={`tel:${CAMPUS.admissions.tel}`}>
                  <Phone aria-hidden="true" />
                  {CAMPUS.admissions.display}
                </a>
                <a href={WHATSAPP.url} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon />
                  WhatsApp
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              </p>
            </div>
          </div>
        )}
      </div>

      <p className={styles.privacy}>We use these details only to respond to your admission enquiry.</p>
    </form>
  );
}
