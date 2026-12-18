import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { LOGOS } from '../../assets/logos';
import { CAMPUS } from '../../data/campus';
import { FOOTER_LINKS, INSTAGRAM, SCHOOL, WHATSAPP } from '../../data/siteContent';
import { InstagramIcon, WhatsAppIcon } from '../common/BrandIcons';
import styles from './Footer.module.css';

const YEAR = new Date().getFullYear();

/**
 * Colophon: the logo, contacts, links and a map of this campus.
 */
export default function Footer() {
  return (
    <footer className={styles.footer}>
      <span className="brick-rule" aria-hidden="true" />

      <div className="container">
        <div className={styles.grid}>
          <div className={styles.brand}>
            <a href="#top" className={styles.logo} aria-label={`${SCHOOL.name}, ${CAMPUS.name}, back to top`}>
              <img src={LOGOS.aais.src} alt={LOGOS.aais.alt} width={LOGOS.aais.width} height={LOGOS.aais.height} />
            </a>
            <p>{SCHOOL.summary}</p>
          </div>

          <div>
            <h2 className={styles.heading}>Talk to our team</h2>
            <ul className={styles.contacts}>
              <li>
                <Phone aria-hidden="true" />
                <span>
                  <strong>Admissions</strong>
                  <a href={`tel:${CAMPUS.admissions.tel}`}>{CAMPUS.admissions.display}</a>
                </span>
              </li>
              <li>
                <Mail aria-hidden="true" />
                <span>
                  <strong>Email</strong>
                  <a href={`mailto:${SCHOOL.email}`}>{SCHOOL.email}</a>
                </span>
              </li>
              <li>
                <MapPin aria-hidden="true" />
                <span>
                  <strong>{CAMPUS.name}</strong>
                  {CAMPUS.address}
                  <a className={styles.directions} href={CAMPUS.mapUrl} target="_blank" rel="noopener noreferrer">
                    Get {CAMPUS.shortName} directions
                    <ArrowUpRight aria-hidden="true" />
                    <span className="visually-hidden">(opens Google Maps in a new tab)</span>
                  </a>
                </span>
              </li>
            </ul>
          </div>

          <nav aria-label="Footer links">
            <h2 className={styles.heading}>Explore AAIS</h2>
            <ul className={styles.links}>
              {[...FOOTER_LINKS.explore, FOOTER_LINKS.academics[4]].map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.mapWrap}>
            <h2 className={styles.heading}>{CAMPUS.findUs}</h2>
            <iframe
              className={styles.map}
              src={CAMPUS.mapEmbedUrl}
              title={`Map showing the AAIS ${CAMPUS.name}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <div className={styles.bottom}>
          <p>
            © {YEAR} {SCHOOL.name}. All rights reserved.
          </p>
          <ul className={styles.social} aria-label="Social and contact links">
            <li>
              <a href={INSTAGRAM.url} target="_blank" rel="noopener noreferrer">
                <InstagramIcon />
                <span className="visually-hidden">Instagram {INSTAGRAM.handle} (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a href={WHATSAPP.url} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon />
                <span className="visually-hidden">WhatsApp admissions (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a href={`mailto:${SCHOOL.email}`}>
                <Mail aria-hidden="true" />
                <span className="visually-hidden">Email {SCHOOL.email}</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
