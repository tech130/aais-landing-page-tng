import Reveal from '../components/common/Reveal';
import VideoFacade from '../components/common/VideoFacade';
import SectionTitle from '../components/ui/SectionTitle';
import { CORE_SIGNOFF, CORE_STATEMENT, CORE_VALUES } from '../data/philosophy';
import { SCHOOL_FILM } from '../data/siteContent';
import styles from './Core.module.css';

/**
 * The AAIS Core on a maroon brick wall: the statement set as a large serif
 * pull-quote beside the school film, then three values in numbered columns.
 */
export default function Core() {
  return (
    <section id="core" className={`section ${styles.core}`} aria-labelledby="core-title">
      <div className="container">
        <SectionTitle
          id="core-title"
          index="03"
          kicker="Philosophy"
          tone="dark"
          title={
            <>
              The AAIS <strong>Core</strong>
            </>
          }
          intro={CORE_SIGNOFF}
        />

        <div className={styles.feature}>
          <Reveal className={styles.statement}>
      
            <p>
                       <span className={styles.closeQuote} aria-hidden="true">
                “
              </span>
              {CORE_STATEMENT.map((part) =>
                part.highlight ? <strong key={part.text}>{part.text}</strong> : <span key={part.text}>{part.text}</span>,
              )}
              <span className={styles.closeQuote} aria-hidden="true">
                ”
              </span>
            </p>
          </Reveal>
          <Reveal className={styles.video} delay={120}>
            <VideoFacade youtubeId={SCHOOL_FILM.youtubeId} title={SCHOOL_FILM.title} />
          </Reveal>
        </div>

        <ul className={styles.values}>
          {CORE_VALUES.map((value, index) => {
            const Icon = value.icon;
            return (
              <Reveal as="li" key={value.id} delay={index * 100} className={styles.value}>
                <p className={styles.valueTop}>
                  <span className={styles.number} aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <Icon aria-hidden="true" strokeWidth={1.5} />
                </p>
                <h3 className={styles.valueTitle}>{value.title}</h3>
                <p>{value.text}</p>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
