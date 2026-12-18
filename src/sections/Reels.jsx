import { useState } from 'react';
import { ExternalLink, Play } from 'lucide-react';
import { InstagramIcon } from '../components/common/BrandIcons';
import Modal from '../components/common/Modal';
import SectionTitle from '../components/ui/SectionTitle';
import { REELS } from '../data/reels';
import { INSTAGRAM } from '../data/siteContent';
import styles from './Reels.module.css';

/**
 * Experience AAIS in Reels: five tall covers pinned up at slight angles,
 * like prints on a noticeboard. (No scroll reveal: the strip scrolls sideways.) A reel loads from Instagram only on request.
 */
export default function Reels() {
  const [activeReel, setActiveReel] = useState(null);

  return (
    <section className="section" aria-labelledby="reels-title">
      <div className="container">
        <SectionTitle
          id="reels-title"
          index="07"
          kicker={INSTAGRAM.handle}
          title={
            <>
              Experience AAIS in <strong>Reels</strong>
            </>
          }
          intro="Follow our journey on Instagram for daily updates and behind‑the‑scenes moments."
        />
      </div>

      <ul className={styles.strip}>
        {REELS.map((reel, index) => (
          <li key={reel.id} className={styles.item}>
            <button type="button" className={styles.card} onClick={() => setActiveReel(reel)}>
              <img src={reel.thumbnail} alt="" width="640" height="640" loading="lazy" decoding="async" />
              <span className={styles.shade} aria-hidden="true" />
              <span className={styles.play} aria-hidden="true">
                <Play />
              </span>
              <span className={styles.tags} aria-label={`Hashtags: ${reel.tags.join(', ')}`}>
                {reel.tags.slice(0, 2).map((tag) => (
                  <span key={tag} className={styles.tag}>
                    {tag}
                  </span>
                ))}
              </span>
              <span className={styles.label}>
                <span aria-hidden="true">Reel</span>
                <strong aria-hidden="true">0{index + 1}</strong>
                <span className="visually-hidden">
                  Watch “{reel.title}” from {INSTAGRAM.handle} (loads Instagram)
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <div className={`container ${styles.follow}`}>
        <a href={INSTAGRAM.url} className={styles.followBtn} target="_blank" rel="noopener noreferrer">
          <InstagramIcon className={styles.followIcon} />
          Follow {INSTAGRAM.handle}
          <span className="visually-hidden"> on Instagram (opens in a new tab)</span>
        </a>
      </div>

      <Modal
        open={Boolean(activeReel)}
        onClose={() => setActiveReel(null)}
        label="Instagram reel"
        size="portrait"
      >
        {activeReel && (
          <div className={styles.player}>
            <iframe
              src={activeReel.embedUrl}
              title={`${activeReel.title} — Instagram reel from ${INSTAGRAM.handle}`}
              className={styles.iframe}
              allow="autoplay; encrypted-media; picture-in-picture; web-share"
              allowFullScreen
            />
            <a href={activeReel.url} target="_blank" rel="noopener noreferrer" className={styles.openLink}>
              Open on Instagram
              <ExternalLink aria-hidden="true" />
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </div>
        )}
      </Modal>
    </section>
  );
}
