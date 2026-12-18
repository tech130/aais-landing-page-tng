import styles from './Button.module.css';

/**
 * Pill button. Renders an <a> when `href` is given.
 * variant: 'primary' (maroon) | 'dark' (ink) | 'outline' | 'light' | 'gold'
 * A trailing icon nudges forward on hover.
 */
export default function Button({
  href,
  variant = 'primary',
  icon: Icon,
  iconPosition = 'end',
  external = false,
  className = '',
  children,
  ...rest
}) {
  const nudge = Icon && iconPosition === 'end' ? styles.nudge : '';
  const classes = `${styles.button} ${styles[variant]} ${nudge} ${className}`;
  const content = (
    <>
      {Icon && iconPosition === 'start' && <Icon className={styles.icon} aria-hidden="true" />}
      <span>{children}</span>
      {Icon && iconPosition === 'end' && <Icon className={styles.icon} aria-hidden="true" />}
    </>
  );

  if (href) {
    const externalProps = external ? { target: '_blank', rel: 'noopener noreferrer' } : {};
    return (
      <a href={href} className={classes} {...externalProps} {...rest}>
        {content}
        {external && <span className="visually-hidden"> (opens in a new tab)</span>}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...rest}>
      {content}
    </button>
  );
}
