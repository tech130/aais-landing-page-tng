import { ArrowDownRight } from 'lucide-react';
import ResponsiveImage from '../components/common/ResponsiveImage';
import Reveal from '../components/common/Reveal';
import SectionTitle from '../components/ui/SectionTitle';
import { ABOUT } from '../data/about';
import { HIGHLIGHTS } from '../data/campus';
import { IMAGES } from '../data/campusImages';
import styles from './About.module.css';

/**
 * Know AAIS: the welcome set as a prospectus opening, four campus highlights
 * as a numbered ledger, and the founder's story beside his framed portrait.
 */
export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <SectionTitle
          id="about-title"
          index="01"
          kicker="Our school"
          title={
            <>
              Know <strong>AAIS</strong>
            </>
          }
          intro={ABOUT.paragraphs[0]}
        />

        <ol className={styles.ledger}>
          {HIGHLIGHTS.map(({ icon: Icon, title, text }, index) => (
            <Reveal as="li" key={title} delay={index * 80} className={styles.entry}>
              <p className={styles.entryTop}>
                <span className={styles.number} aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <Icon aria-hidden="true" strokeWidth={1.5} />
              </p>
              <h3 className={styles.entryTitle}>{title}</h3>
              <p>{text}</p>
            </Reveal>
          ))}
        </ol>

        <p className={styles.bridge}>
          {ABOUT.paragraphs[1]}{' '}
          <a href="#voices" className={styles.bridgeLink}>
            Hear from our community
            <ArrowDownRight aria-hidden="true" />
          </a>
        </p>

        <Reveal as="article" className={styles.founder}>
          <div className={styles.plaque}>
            <ResponsiveImage image={IMAGES.founder} />
          </div>
          <div className={styles.founderBody}>
            <p className={styles.founderEyebrow}>Our Founder</p>
            <h3 className={styles.founderTitle}>{ABOUT.founder.heading}</h3>
            {ABOUT.founder.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
