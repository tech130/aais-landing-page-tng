import { ArrowRight, BookOpen, FileText } from 'lucide-react';
import Reveal from '../components/common/Reveal';
import Button from '../components/ui/Button';
import SectionTitle from '../components/ui/SectionTitle';
import { ADMISSION_INTRO, ADMISSION_SIGNOFF, ADMISSION_STEPS } from '../data/admissions';
import { DOCUMENTS } from '../data/siteContent';
import styles from './Admissions.module.css';

/**
 * Admission Procedure as a walked path: four numbered steps joined by a
 * dashed line, then the sign-off with the guide and brochure downloads.
 */
export default function Admissions() {
  return (
    <section id="admissions" className="section" aria-labelledby="admissions-title">
      <div className="container">
        <SectionTitle
          id="admissions-title"
          index="09"
          kicker="Four steps"
          title={
            <>
              Admission <strong>Procedure</strong>
            </>
          }
          intro={ADMISSION_INTRO[0]}
        />

        <ol className={styles.steps}>
          {ADMISSION_STEPS.map((step, index) => {
            const Icon = step.icon;
            return (
              <Reveal as="li" key={step.id} delay={index * 110} className={styles.step}>
                <p className={styles.marker}>
                  <span className={styles.number} aria-hidden="true">
                    {index + 1}
                  </span>
                  <span className="visually-hidden">Step {index + 1}</span>
                </p>
                <div className={styles.body}>
                  <Icon className={styles.icon} aria-hidden="true" strokeWidth={1.5} />
                  <h3 className={styles.title}>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </Reveal>
            );
          })}
        </ol>

        <div className={styles.outro}>
          <p className={styles.signoff}>
            {ADMISSION_INTRO[1]} <strong>{ADMISSION_SIGNOFF}</strong>
          </p>
          <div className={styles.actions}>
            <Button href="#enquiry" icon={ArrowRight}>
              Apply Now
            </Button>
            <Button href={DOCUMENTS.admissionGuide} variant="outline" icon={FileText} iconPosition="start" external>
              Admission Guide
            </Button>
            <Button href={DOCUMENTS.brochure} variant="outline" icon={BookOpen} iconPosition="start" external>
              Brochure
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
