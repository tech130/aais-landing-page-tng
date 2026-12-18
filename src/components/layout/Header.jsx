import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { LOGOS } from '../../assets/logos';
import { CAMPUS } from '../../data/campus';
import { NAV_LINKS, SCHOOL } from '../../data/siteContent';
import { useScrollSpy } from '../../hooks/useScrollSpy';
import styles from './Header.module.css';

const SECTION_IDS = NAV_LINKS.map((link) => link.id);

/**
 * Prospectus header: a slim maroon note that scrolls away, then a sticky
 * paper bar – logo, hairline-underlined navigation, phone and an enquiry
 * pill. Below 1100px the navigation opens as a full-height index page with
 * large serif links.
 */
export default function Header() {
  const activeId = useScrollSpy(SECTION_IDS);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    document.body.classList.add('is-locked');
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.classList.remove('is-locked');
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const close = () => setMenuOpen(false);

  return (
    <>
      <div className={styles.note}>
        <div className={`container ${styles.noteInner}`}>
          <p className={styles.noteLead}>
            <MapPin aria-hidden="true" />
            {CAMPUS.locality}
          </p>
          <ul className={styles.noteLinks}>
            <li className={styles.hideSm}>
              <a href={`mailto:${SCHOOL.email}`}>
                <Mail aria-hidden="true" />
                {SCHOOL.email}
              </a>
            </li>
            <li>
              <a href={`tel:${CAMPUS.admissions.tel}`}>
                <Phone aria-hidden="true" />
                {CAMPUS.admissions.display}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <header className={`${styles.header} ${scrolled ? styles.scrolled : ''} ${menuOpen ? styles.menuIsOpen : ''}`}>
        <div className={`container ${styles.bar}`}>
          <a href="#top" className={styles.logo} aria-label={`${SCHOOL.name}, ${CAMPUS.name}, home`} onClick={close}>
            <img src={LOGOS.aais.src} alt={LOGOS.aais.alt} width={LOGOS.aais.width} height={LOGOS.aais.height} />
          </a>

          <nav id="site-nav" className={`${styles.nav} ${menuOpen ? styles.navOpen : ''}`} aria-label="Primary">
            <ul className={styles.navList}>
              {NAV_LINKS.map((link, index) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className={`${styles.navLink} ${activeId === link.id ? styles.active : ''}`}
                    aria-current={activeId === link.id ? 'location' : undefined}
                    onClick={close}
                  >
                    <span className={styles.navIndex} aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className={styles.navFoot}>
              <a href={`tel:${CAMPUS.admissions.tel}`}>
                <Phone aria-hidden="true" />
                {CAMPUS.admissions.display}
              </a>
              <a href={`mailto:${SCHOOL.email}`}>
                <Mail aria-hidden="true" />
                {SCHOOL.email}
              </a>
            </div>
          </nav>

          <div className={styles.actions}>
            <a href="#enquiry" className={styles.apply} onClick={close}>
              Enquire now
              <ArrowUpRight aria-hidden="true" />
            </a>
            <button
              ref={toggleRef}
              type="button"
              className={styles.menuToggle}
              aria-expanded={menuOpen}
              aria-controls="site-nav"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span className={styles.burger} aria-hidden="true" />
              <span className="visually-hidden">{menuOpen ? 'Close menu' : 'Open menu'}</span>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
