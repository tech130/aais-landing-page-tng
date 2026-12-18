import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import ResponsiveImage from '../components/common/ResponsiveImage';
import SectionTitle from '../components/ui/SectionTitle';
import { IMAGES } from '../data/campusImages';
import { TESTIMONIALS } from '../data/testimonials';
import styles from './Voices.module.css';

const initials = (name) =>
  name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('');

/**
 * Voices of AAIS as a letters page: the chosen testimonial is set large in
 * serif, and every voice is listed beside it so a visitor can pick whom to
 * hear from (or step through with the arrows).
 */
export default function Voices() {
  const [index, setIndex] = useState(0);
  const count = TESTIMONIALS.length;
  const goTo = (next) => setIndex((next + count) % count);
  const { image, focal } = IMAGES.voicesBackdrop;

  return (
    <section id="voices" className={`section section--paper ${styles.voices}`} aria-labelledby="voices-title">
      <div className="container">
        <SectionTitle
          id="voices-title"
          index="06"
          kicker="In their words"
          layout="stack"
          title={
            <>
              Voices of <strong>AAIS</strong>
            </>
          }
        />

        <div
          className={styles.layout}
          role="group"
          aria-roledescription="carousel"
          aria-label="Testimonials"
          onKeyDown={(event) => {
            if (event.key === 'ArrowRight') goTo(index + 1);
            if (event.key === 'ArrowLeft') goTo(index - 1);
          }}
        >
          <div className={styles.portrait} aria-hidden="true">
            <ResponsiveImage image={image} focal={focal} decorative />
          </div>

          <div className={styles.stage}>
            <div className={styles.quotes} aria-live="polite">
              {TESTIMONIALS.map((item, i) => (
                <figure
                  key={item.id}
                  className={`${styles.quote} ${i === index ? styles.quoteActive : ''}`}
                  aria-hidden={i !== index}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${i + 1} of ${count}`}
                >
                  <blockquote>
                    <p>
                      <span className={styles.openMark} aria-hidden="true">
                        “
                      </span>
                      {item.quote}
                      <span className={styles.closeMark} aria-hidden="true">
                        ”
                      </span>
                    </p>
                  </blockquote>
                  <figcaption>
                    <strong>{item.name}</strong>
                    <span>{item.role}</span>
                  </figcaption>
                </figure>
              ))}
            </div>

            <div className={styles.controls}>
              <button type="button" className={styles.arrow} onClick={() => goTo(index - 1)}>
                <ArrowLeft aria-hidden="true" />
                <span className="visually-hidden">Previous testimonial</span>
              </button>
              <button type="button" className={styles.arrow} onClick={() => goTo(index + 1)}>
                <ArrowRight aria-hidden="true" />
                <span className="visually-hidden">Next testimonial</span>
              </button>
              <p className={styles.count} aria-hidden="true">
                <strong>{String(index + 1).padStart(2, '0')}</strong> / {String(count).padStart(2, '0')}
              </p>
            </div>
          </div>

          <ul className={styles.people}>
            {TESTIMONIALS.map((item, i) => (
              <li key={item.id}>
                <button
                  type="button"
                  className={`${styles.person} ${i === index ? styles.personActive : ''}`}
                  aria-current={i === index ? 'true' : undefined}
                  onClick={() => goTo(i)}
                >
                  <span className={styles.avatar} aria-hidden="true">
                    {initials(item.name)}
                  </span>
                  <span className={styles.personText}>
                    <strong>{item.name}</strong>
                    <span>{item.role}</span>
                  </span>
                  <span className="visually-hidden">
                    show testimonial {i + 1} of {count}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
