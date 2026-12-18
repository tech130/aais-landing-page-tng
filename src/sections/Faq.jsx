import { useState } from 'react';
import { ChevronDown, Phone } from 'lucide-react';
import { WhatsAppIcon } from '../components/common/BrandIcons';
import SectionTitle from '../components/ui/SectionTitle';
import { CAMPUS } from '../data/campus';
import { FAQS } from '../data/faqs';
import { WHATSAPP } from '../data/siteContent';
import styles from './Faq.module.css';

function AnswerBlock({ block }) {
  if (block.type === 'table') {
    return (
      <div className={styles.answerBlock}>
        {block.title && <h4 className={styles.blockTitle}>{block.title}</h4>}
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <caption className="visually-hidden">{block.caption}</caption>
            <thead>
              <tr>
                {block.head.map((cell) => (
                  <th key={cell} scope="col">{cell}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row.join('|')}>
                  {row.map((cell, index) => <td key={`${index}-${cell}`}>{cell}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (block.type === 'list') {
    return (
      <div className={styles.answerBlock}>
        {block.title && <h4 className={styles.blockTitle}>{block.title}</h4>}
        <ul className={styles.bullets}>
          {block.items.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </div>
    );
  }

  return block.type === 'note'
    ? <p className={styles.note}>{block.text}</p>
    : <p className={styles.answerBlock}>{block.text}</p>;
}

export default function Faq() {
  const [openId, setOpenId] = useState(FAQS[0]?.id ?? null);

  return (
    <section id="faq" className={`section section--paper ${styles.section}`} aria-labelledby="faq-title">
      <div className={`container ${styles.layout}`}>
        <div className={styles.intro}>
          <SectionTitle
            id="faq-title"
            index="10"
            kicker="FAQs"
            layout="stack"
            title={<>Questions, <strong>answered</strong></>}
            intro={`Helpful details for families considering the ${CAMPUS.name}.`}
            className={styles.sectionTitle}
          />
          <aside className={styles.help} aria-label="Admissions help">
            <p className={styles.helpTitle}>Need a little more help?</p>
            <p>Our admissions team can help you with school visits, grade placement and the next steps.</p>
            <a href={`tel:${CAMPUS.admissions.tel}`} className={styles.helpLink}>
              <Phone aria-hidden="true" />
              <span>Call admissions <strong>{CAMPUS.admissions.display}</strong></span>
            </a>
            <a href={WHATSAPP.url} className={styles.helpLink} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon />
              <span>Chat on WhatsApp <span className="visually-hidden">(opens in a new tab)</span></span>
            </a>
          </aside>
        </div>

        <div className={styles.questions}>
          {FAQS.map((faq, index) => {
            const open = openId === faq.id;
            const buttonId = `faq-button-${faq.id}`;
            const panelId = `faq-panel-${faq.id}`;
            return (
              <article className={`${styles.item} ${open ? styles.itemOpen : ''}`} key={faq.id}>
                <h3 className={styles.question}>
                  <button
                    type="button"
                    id={buttonId}
                    className={styles.trigger}
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenId(open ? null : faq.id)}
                  >
                    <span className={styles.number}>{String(index + 1).padStart(2, '0')}</span>
                    <span>{faq.question}</span>
                    <ChevronDown className={styles.chevron} aria-hidden="true" />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={styles.panel}
                  inert={!open}
                >
                  <div className={styles.panelInner}>
                    <div className={styles.answer}>
                      {faq.answer.map((block, blockIndex) => (
                        <AnswerBlock key={`${faq.id}-${blockIndex}`} block={block} />
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
