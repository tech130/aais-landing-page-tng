import { useState } from 'react';
import { Play } from 'lucide-react';
import styles from './VideoFacade.module.css';

/**
 * Lightweight YouTube embed: shows the official thumbnail and only loads the
 * player (youtube-nocookie) when the visitor presses play. Saves ~1 MB of
 * third-party script on page load and avoids tracking until opt-in.
 */
export default function VideoFacade({ youtubeId, title, className = '' }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className={`${styles.frame} ${className}`}>
      {playing ? (
        <iframe
          className={styles.iframe}
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      ) : (
        <button type="button" className={styles.poster} onClick={() => setPlaying(true)}>
          <img
            className={styles.thumb}
            src={`https://i.ytimg.com/vi/${youtubeId}/maxresdefault.jpg`}
            alt=""
            width="1280"
            height="720"
            loading="lazy"
            decoding="async"
          />
          <span className={styles.shade} aria-hidden="true" />
          <span className={styles.play} aria-hidden="true">
            <Play />
          </span>
          <span className={styles.caption}>
            <span className={styles.captionLabel}>Watch the film</span>
            <span className={styles.captionTitle}>{title}</span>
          </span>
          <span className="visually-hidden">Play video: {title} (loads YouTube)</span>
        </button>
      )}
    </div>
  );
}
