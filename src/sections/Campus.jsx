import { MapPin, Navigation, Phone } from 'lucide-react';
import ResponsiveImage from '../components/common/ResponsiveImage';
import Reveal from '../components/common/Reveal';
import Button from '../components/ui/Button';
import SectionTitle from '../components/ui/SectionTitle';
import { CAMPUS, SISTER_CAMPUS } from '../data/campus';
import { IMAGES } from '../data/campusImages';
import styles from './Campus.module.css';

/**
 * This page's campus: a wide photograph with a round "since" stamp, and a
 * fact sheet – highlights, the curriculum ledger and how to find it.
 */
export default function Campus() {
  const { image, focal } = IMAGES.campus;

  return (
    <section
      id="campus"
      className={`section section--paper ${styles.campus}`}
      aria-labelledby="campus-title"
    >
      <div className="container">
        <SectionTitle
          id="campus-title"
          index="08"
          kicker={CAMPUS.locality}
          title={
            <>
              Our <strong>{CAMPUS.name}</strong>
            </>
          }
          intro={CAMPUS.description}
        />

        <div className={styles.grid}>
          <Reveal className={styles.media}>
            <ResponsiveImage image={image} focal={focal} />
            <p className={styles.stamp}>
              <span>{CAMPUS.sinceLabel}</span>
              <strong>{CAMPUS.since}</strong>
            </p>
            <p className={styles.plate}>
              <strong>{CAMPUS.name}</strong>
              {CAMPUS.grades}
            </p>
          </Reveal>

          <div className={styles.sheet}>
            <ul className={styles.highlights} aria-label={`${CAMPUS.name} highlights`}>
              {CAMPUS.highlights.map(({ label, icon: Icon }) => (
                <li key={label}>
                  <Icon aria-hidden="true" strokeWidth={1.6} />
                  {label}
                </li>
              ))}
            </ul>

            <dl className={styles.ledger}>
              {CAMPUS.curriculum.map((row) => (
                <div key={row.grades}>
                  <dt>{row.grades}</dt>
                  <dd>{row.programme}</dd>
                </div>
              ))}
            </dl>

            <div className={styles.find}>
              <p>
                <MapPin aria-hidden="true" />
                {CAMPUS.address}
              </p>
              <p>
                <Phone aria-hidden="true" />
                <a href={`tel:${CAMPUS.phone.tel}`}>{CAMPUS.phone.display}</a>
              </p>
              <Button href={CAMPUS.mapUrl} icon={Navigation} iconPosition="start" variant="dark" external>
                Get Directions
              </Button>
            </div>
          </div>
        </div>

      </div>
      <div className="container container--wide">
        <p className={styles.sister}>
          <span className={styles.sisterTag}>Also in Chennai</span>
          <span>
            <strong>{SISTER_CAMPUS.name}.</strong> {SISTER_CAMPUS.note}{' '}
            <a href={`tel:${SISTER_CAMPUS.phone.tel}`}>{SISTER_CAMPUS.phone.display}</a>
          </span>
        </p>
      </div>
    </section>
  );
}
