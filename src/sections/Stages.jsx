import { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import ResponsiveImage from '../components/common/ResponsiveImage';
import SectionTitle from '../components/ui/SectionTitle';
import { CAMPUS } from '../data/campus';
import { PROGRAMMES } from '../data/programmes';
import { useMediaQuery } from '../hooks/useMediaQuery';
import styles from './Stages.module.css';

/**
 * Stages of Excellence as a stage explorer: the four stages form a path
 * (a tab list) and the chosen stage opens as a spread – arch photograph,
 * programme, points, curriculum and the grades it covers.
 */
export default function Stages() {
  const [activeId, setActiveId] = useState(PROGRAMMES[0].id);
  const isDesktop = useMediaQuery('(min-width: 1000px)');
  const pathRef = useRef(null);
  const tabRefs = useRef({});

  useEffect(() => {
    if (isDesktop) return;

    const path = pathRef.current;
    const activeTab = tabRefs.current[activeId];
    if (!path || !activeTab) return;

    const pathRect = path.getBoundingClientRect();
    const tabRect = activeTab.getBoundingClientRect();
    const paddingLeft = Number.parseFloat(window.getComputedStyle(path).paddingLeft) || 0;
    const left = path.scrollLeft + tabRect.left - pathRect.left - paddingLeft;

    path.scrollTo({
      left,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
  }, [activeId, isDesktop]);

  const onKeyDown = (event) => {
    const current = PROGRAMMES.findIndex((stage) => stage.id === activeId);
    const last = PROGRAMMES.length - 1;
    let next = null;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = current === last ? 0 : current + 1;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = current === 0 ? last : current - 1;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = last;
    if (next === null) return;
    event.preventDefault();
    const id = PROGRAMMES[next].id;
    setActiveId(id);
    tabRefs.current[id]?.focus({ preventScroll: true });
  };

  return (
    <section id="academics" className="section section--paper" aria-labelledby="academics-title">
      <div className="container">
        <SectionTitle
          id="academics-title"
          index="02"
          kicker="Academics"
          title={
            <>
              Stages of <strong>Excellence</strong>
            </>
          }
          intro={`One continuous academic journey in ${CAMPUS.name}, from Toddler to Grade 12. Children move from early discovery to deeper subject study, building curiosity, critical thinking and independence at each stage. The programme grows with them, helping every learner prepare for the next step.`}
        />

        <div className={styles.explorer}>
          <div
            className={styles.path}
            ref={pathRef}
            role="tablist"
            aria-label="Stages of Excellence"
            aria-orientation={isDesktop ? 'vertical' : 'horizontal'}
            onKeyDown={onKeyDown}
          >
            {PROGRAMMES.map((stage, index) => {
              const selected = stage.id === activeId;
              const Icon = stage.icon;
              return (
                <button
                  key={stage.id}
                  ref={(node) => {
                    tabRefs.current[stage.id] = node;
                  }}
                  type="button"
                  role="tab"
                  id={`stage-tab-${stage.id}`}
                  aria-selected={selected}
                  aria-controls={`stage-panel-${stage.id}`}
                  tabIndex={selected ? 0 : -1}
                  className={`${styles.stop} ${selected ? styles.stopActive : ''}`}
                  onClick={() => setActiveId(stage.id)}
                >
                  <span className={styles.marker} aria-hidden="true">
                    <Icon strokeWidth={1.6} />
                  </span>
                  <span className={styles.stopText}>
                    <span className={styles.stopMeta}>
                      Stage {index + 1} · Ages {stage.age}
                    </span>
                    <span className={styles.stopTitle}>{stage.title}</span>
                    <span className={styles.stopGrades}>{stage.gradeRange}</span>
                  </span>
                </button>
              );
            })}
          </div>

          {PROGRAMMES.map((stage) => {
            const selected = stage.id === activeId;
            return (
              <article
                key={stage.id}
                role="tabpanel"
                id={`stage-panel-${stage.id}`}
                aria-labelledby={`stage-tab-${stage.id}`}
                hidden={!selected}
                tabIndex={0}
                className={styles.spread}
              >
                <div className={styles.media}>
                  <ResponsiveImage image={stage.image} focal={stage.focal} />
                  <p className={styles.age}>
                    <span>Ages</span>
                    <strong>{stage.age}</strong>
                  </p>
                </div>

                <div className={styles.body}>
                  <p className={styles.programme}>{stage.programme}</p>
                  <h3 className={styles.title}>{stage.title}</h3>
                  <p className={styles.description}>{stage.description}</p>

                  <ul className={styles.points}>
                    {stage.points.map((point) => (
                      <li key={point}>
                        <Check aria-hidden="true" />
                        {point}
                      </li>
                    ))}
                  </ul>

                  {stage.note && <p className={styles.note}>{stage.note}</p>}

                  <dl className={styles.facts}>
                    <div>
                      <dt>Curriculum</dt>
                      <dd>{stage.curriculum}</dd>
                    </div>
                    <div>
                      <dt>Grades</dt>
                      <dd>
                        <ul className={styles.grades} aria-label={stage.gradeRange}>
                          {stage.grades.map((grade) => (
                            <li key={grade}>{grade}</li>
                          ))}
                        </ul>
                      </dd>
                    </div>
                  </dl>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
