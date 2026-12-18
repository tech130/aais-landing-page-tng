import styles from './SectionTitle.module.css';

/**
 * Chapter heading in the prospectus manner: a numbered kicker on a hairline,
 * then a large serif title on the left with the intro set beside it.
 * `<strong>` inside the title is rendered as the italic accent.
 * tone: 'light' (default, on paper) | 'dark' (on maroon / green bands)
 * layout: 'split' (title left, intro right) | 'stack'
 */
export default function SectionTitle({
  id,
  title,
  intro,
  index,
  kicker,
  tone = 'light',
  layout = 'split',
  size = 'normal',
  className = '',
}) {
  const sizeClass = size === 'large' ? styles.large : '';

  return (
    <header className={`${styles.wrap} ${styles[tone]} ${styles[layout]} ${sizeClass} ${className}`}>
      {(index || kicker) && (
        <p className={styles.kicker}>
          {index && (
            <span className={styles.index} aria-hidden="true">
              {index}
            </span>
          )}
          {kicker && <span>{kicker}</span>}
        </p>
      )}
      <h2 id={id} className={styles.title}>
        {title}
      </h2>
      {intro && <p className={styles.intro}>{intro}</p>}
    </header>
  );
}
