import { Mail, MapPin, Phone } from 'lucide-react';
import { WhatsAppIcon } from '../components/common/BrandIcons';
import AdmissionForm from '../components/form/AdmissionForm';
import { CAMPUS } from '../data/campus';
import { SCHOOL, WHATSAPP } from '../data/siteContent';
import styles from './Cta.module.css';

/**
 * Closing spread on the maroon brick wall: the invitation and every way to
 * reach admissions on the left, the enquiry form on a paper card on the right.
 */
export default function Cta() {
  return (
    <section id="contact" className={styles.section} aria-labelledby="contact-title">
      <div className={`container ${styles.container}`}>
        <div className={styles.heading}>
          <p className={styles.eyebrow}>Your next chapter starts here</p>
          <h2 id="contact-title">
            Come see what <em>learning can be.</em>
          </h2>
          <p className={styles.intro}>
            Visit us in {CAMPUS.locality}, talk with our admissions team, or send an enquiry. We would love to meet
            your family.
          </p>
          <ul className={styles.contacts}>
            <li>
              <a href={`tel:${CAMPUS.admissions.tel}`}>
                <Phone aria-hidden="true" />
                <span>Admissions</span>
                <strong>{CAMPUS.admissions.display}</strong>
              </a>
            </li>
            <li>
              <a href={`tel:${CAMPUS.phone.tel}`}>
                <Phone aria-hidden="true" />
                <span>School office</span>
                <strong>{CAMPUS.phone.display}</strong>
              </a>
            </li>
            <li>
              <a href={WHATSAPP.url} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon />
                <span>WhatsApp</span>
                <strong>{WHATSAPP.display}</strong>
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a href={`mailto:${SCHOOL.email}`}>
                <Mail aria-hidden="true" />
                <span>Email</span>
                <strong>{SCHOOL.email}</strong>
              </a>
            </li>
            <li>
              <a href={CAMPUS.mapUrl} target="_blank" rel="noopener noreferrer">
                <MapPin aria-hidden="true" />
                <span>Find {CAMPUS.shortName}</span>
                <strong>{CAMPUS.address}</strong>
                <span className="visually-hidden"> (opens Google Maps in a new tab)</span>
              </a>
            </li>
          </ul>
        </div>

        <div id="contact-enquiry" className={styles.formPanel}>
          <div className={styles.formHeading}>
            <p className={styles.formEyebrow}>{CAMPUS.name}</p>
            <h3 id="contact-enquiry-title">
              Admission <em>enquiry</em>
            </h3>
          </div>
          <AdmissionForm formLocation="contact" variant="card" headingId="contact-enquiry-title" />
        </div>
      </div>
    </section>
  );
}
