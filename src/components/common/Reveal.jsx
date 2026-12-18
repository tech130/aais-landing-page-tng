import { useInView } from '../../hooks/useInView';

/**
 * Gentle fade-and-rise on first scroll into view. Purely presentational:
 * content is never hidden before the observer has attached, and the
 * prefers-reduced-motion media query disables the movement (utilities.css).
 */
export default function Reveal({ as: Tag = 'div', delay = 0, className = '', style, children, ...rest }) {
  const [ref, inView] = useInView();
  const mergedStyle = delay ? { ...style, '--reveal-delay': `${delay}ms` } : style;

  return (
    <Tag
      ref={ref}
      className={`reveal ${className}`}
      data-revealed={inView === null ? undefined : String(inView)}
      style={mergedStyle}
      {...rest}
    >
      {children}
    </Tag>
  );
}
