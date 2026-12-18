import ResponsiveImage from '../components/common/ResponsiveImage';
import Reveal from '../components/common/Reveal';
import SectionTitle from '../components/ui/SectionTitle';
import { DIFFERENCE_PILLARS, DIFFERENCE_QUOTE } from '../data/philosophy';
import styles from './Difference.module.css';

/**
 * The AAIS Difference: three pillars as a staggered row of arch photographs,
 * each with its numeral and icon, like plates in a prospectus.
 */
export default function Difference() {
  return (
    <section className="section" aria-labelledby="difference-title">
      <div className="container">
        <SectionTitle
          id="difference-title"
          index="04"
          kicker="Three pillars"
          title={
            <>
              The AAIS <strong>Difference</strong>
            </>
          }
          intro={DIFFERENCE_QUOTE}
        />

        <ul className={styles.grid}>
          {DIFFERENCE_PILLARS.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <Reveal as="li" key={pillar.id} delay={index * 120} className={styles.pillar}>
                <div className={styles.media}>
                  <ResponsiveImage
                    image={pillar.image}
                    focal={pillar.focal}
                  />
                  <span className={styles.badge} aria-hidden="true">
                    <Icon strokeWidth={1.6} />
                  </span>
                </div>
                <div className={styles.body}>
                  <p className={styles.number}>
                    <span aria-hidden="true">0{index + 1}</span>
                    <span className="visually-hidden">Pillar {index + 1}</span>
                  </p>
                  <h3 className={styles.title}>{pillar.title}</h3>
                  <p>{pillar.text}</p>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
