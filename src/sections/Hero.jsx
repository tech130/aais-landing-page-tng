import { useCallback, useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Pause, Phone, Play, Sprout } from 'lucide-react';
import ResponsiveImage, { Logo } from '../components/common/ResponsiveImage';
import AdmissionForm from '../components/form/AdmissionForm';
import Button from '../components/ui/Button';
import { LOGOS } from '../assets/logos';
import { CAMPUS, HERO } from '../data/campus';
import { IMAGES } from '../data/campusImages';
import { SCHOOL } from '../data/siteContent';
import { usePrefersReducedMotion } from '../hooks/useMediaQuery';
import styles from './Hero.module.css';

const AUTOPLAY_MS = 6500;
const SLIDES = HERO.slides.map((slide, index) => ({ ...slide, ...IMAGES.heroSlides[index] }));
const TICKER = [...CAMPUS.pathways.split(' · '), CAMPUS.grades, CAMPUS.locality];
const pad = (n) => String(n).padStart(2, '0');

/**
 * Prospectus cover: the three official headlines set large in serif on the
 * left and their photographs in a brick-red arch on the right, changing
 * together. The enquiry form sits below as an admission ticket, and a ticker
 * of this campus's pathways closes the cover.
 */
export default function Hero() {
  const reducedMotion = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const count = SLIDES.length;

  const goTo = useCallback((next) => setIndex((next + count) % count), [count]);
  const playing = !reducedMotion && !userPaused && !hovered;

  useEffect(() => {
    if (!playing) return undefined;
    const timer = setTimeout(() => setIndex((current) => (current + 1) % count), AUTOPLAY_MS);
    return () => clearTimeout(timer);
  }, [playing, index, count]);

  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-heading">
      <h1 id="hero-heading" className="visually-hidden">
        {SCHOOL.name}, {CAMPUS.name}, {CAMPUS.locality}
      </h1>

      <div
        className={`container ${styles.cover}`}
        role="region"
        aria-roledescription="carousel"
        aria-label={`Welcome to the AAIS ${CAMPUS.name}`}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setHovered(false);
        }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight') goTo(index + 1);
          if (event.key === 'ArrowLeft') goTo(index - 1);
        }}
      >
        <div className={styles.copy}>
          <p className={styles.eyebrow}>
            <Sprout aria-hidden="true" />
            {HERO.eyebrow}
          </p>

          <div className={styles.headlines} aria-live={playing ? 'off' : 'polite'}>
            {SLIDES.map((slide, i) => {
              const active = i === index;
              return (
                <div
                  key={slide.id}
                  className={`${styles.headline} ${active ? styles.headlineActive : ''}`}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${i + 1} of ${count}`}
                  aria-hidden={!active}
                  inert={!active}
                >
                  <h2 className={styles.title}>
                    {slide.title.map((line) => (
                      <span key={line}>{line} </span>
                    ))}
                    <em>{slide.accent}</em>
                  </h2>
                  <p className={styles.lead}>{slide.text}</p>
                  <div className={styles.actions}>
                    <Button href={slide.cta.href} icon={ArrowRight}>
                      {slide.cta.label}
                    </Button>
                    <a href="#about" className={styles.explore}>Read our school story <span aria-hidden="true">↗</span></a>
                    <a href={`tel:${CAMPUS.admissions.tel}`} className={styles.call}>
                      <Phone aria-hidden="true" />
                      <span>
                        Call admissions
                        <strong>{CAMPUS.admissions.display}</strong>
                      </span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          <div className={styles.controls}>
            <p className={styles.counter} aria-hidden="true">
              <strong>{pad(index + 1)}</strong> / {pad(count)}
            </p>
            <div className={styles.bars}>
              {SLIDES.map((slide, i) => (
                <button
                  key={slide.id}
                  type="button"
                  className={`${styles.barBtn} ${i === index ? styles.barActive : ''} ${playing ? styles.barPlaying : ''}`}
                  onClick={() => goTo(i)}
                  aria-current={i === index ? 'true' : undefined}
                  style={{ '--autoplay': `${AUTOPLAY_MS}ms` }}
                >
                  <span className="visually-hidden">
                    Show slide {i + 1}: {slide.title.join(' ')} {slide.accent}
                  </span>
                </button>
              ))}
            </div>
            <div className={styles.arrows}>
              <button type="button" className={styles.arrow} onClick={() => goTo(index - 1)}>
                <ArrowLeft aria-hidden="true" />
                <span className="visually-hidden">Previous slide</span>
              </button>
              <button type="button" className={styles.arrow} onClick={() => goTo(index + 1)}>
                <ArrowRight aria-hidden="true" />
                <span className="visually-hidden">Next slide</span>
              </button>
              {!reducedMotion && (
                <button
                  type="button"
                  className={styles.arrow}
                  onClick={() => setUserPaused((paused) => !paused)}
                  aria-pressed={userPaused}
                >
                  {userPaused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
                  <span className="visually-hidden">{userPaused ? 'Play slideshow' : 'Pause slideshow'}</span>
                </button>
              )}
            </div>
          </div>
        </div>

        <div className={styles.visual}>
          <span className={styles.backArch} aria-hidden="true" />
          <div className={styles.arch}>
            {SLIDES.map((slide, i) => (
              <div key={slide.id} className={`${styles.photo} ${i === index ? styles.photoActive : ''}`}>
                <ResponsiveImage
                  image={slide.image}
                  focal={slide.focal}
                  priority={i === 0}
                  decorative={i !== index}
                />
              </div>
            ))}
          </div>

          <dl className={styles.card}>
            <div>
              <dt>Grades</dt>
              <dd>{CAMPUS.grades}</dd>
            </div>
            <div>
              <dt>{CAMPUS.sinceLabel}</dt>
              <dd>{CAMPUS.since}</dd>
            </div>
          </dl>

          <div className={styles.accred}>
            <Logo logo={LOGOS.ib} className={styles.ib} />
            <Logo logo={LOGOS.cambridge} className={styles.cambridge} />
          </div>
        </div>
      </div>

      <div className={`container ${styles.ticketRow}`}>
        <aside id="enquiry" className={styles.ticket} aria-labelledby="hero-enquiry-title">
          <div className={styles.stub}>
            <p className={styles.stubKicker}>{CAMPUS.name}</p>
            <h2 id="hero-enquiry-title" className={styles.stubTitle}>
              Admission <em>Enquiry</em>
            </h2>
            <p className={styles.stubText}>Share your details and our team will call you back.</p>
          </div>
          <div className={styles.ticketBody}>
            <AdmissionForm formLocation="hero" variant="bar" headingId="hero-enquiry-title" />
          </div>
        </aside>
      </div>

      <div className={styles.ticker} aria-hidden="true">
        <div className={styles.tickerTrack}>
          {[0, 1, 2, 3].map((copy) => (
            <ul key={copy} className={styles.tickerList}>
              {TICKER.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
