import { useEffect, useState } from 'react';
import { ArrowUp, PenLine, Phone } from 'lucide-react';
import { CAMPUS } from '../../data/campus';
import { WHATSAPP } from '../../data/siteContent';
import { WhatsAppIcon } from '../common/BrandIcons';
import styles from './FloatingActions.module.css';

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <div className={styles.floating}>
        <button
          type="button"
          className={`${styles.toTop} ${showTop ? styles.visible : ''}`}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          tabIndex={showTop ? 0 : -1}
          aria-hidden={!showTop}
        >
          <ArrowUp aria-hidden="true" />
          <span className="visually-hidden">Back to top</span>
        </button>
        <a href={WHATSAPP.url} className={styles.whatsapp} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon />
          <span className="visually-hidden">Chat with admissions on WhatsApp (opens in a new tab)</span>
        </a>
      </div>

      <nav className={styles.mobileBar} aria-label="Quick actions">
        <a href={`tel:${CAMPUS.admissions.tel}`} className={styles.barItem}>
          <Phone aria-hidden="true" />
          Call
        </a>
        <a href={WHATSAPP.url} className={styles.barItem} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon />
          WhatsApp
          <span className="visually-hidden"> (opens in a new tab)</span>
        </a>
        <a href="#contact" className={`${styles.barItem} ${styles.barPrimary}`}>
          <PenLine aria-hidden="true" />
          Enquire
        </a>
      </nav>
    </>
  );
}
