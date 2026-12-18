import { useEffect, useState } from 'react';
import AdmissionForm from './AdmissionForm';
import Modal from '../common/Modal';
import { CAMPUS } from '../../data/campus';
import styles from './AdmissionsPopup.module.css';

/** Opens a single, dismissible invitation five seconds after the page is ready. */
export default function AdmissionsPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setOpen(true), 5000);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <Modal open={open} onClose={() => setOpen(false)} label={`Start an admission enquiry for ${CAMPUS.name}`} size="wide">
      <section className={styles.popup} aria-labelledby="admissions-popup-title">
        <p className={styles.kicker}>Admissions 2026 to 27 · {CAMPUS.shortName}</p>
        <h2 id="admissions-popup-title">A thoughtful beginning <em>starts here.</em></h2>
        <p className={styles.intro}>Tell us a little about your family and our admissions team will be in touch.</p>
        <AdmissionForm formLocation="admissions-popup" variant="popup" headingId="admissions-popup-title" />
      </section>
    </Modal>
  );
}
