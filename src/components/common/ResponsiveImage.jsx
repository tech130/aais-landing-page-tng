import manifest from '../../data/originalImages.json';

const IMAGE_BASE = `${import.meta.env.BASE_URL}images/`;

/**
 * <img> backed by the original, unmodified image file.
 * - `focal` sets object-position so each crop keeps faces in frame;
 *   `focalMobile` (optional) overrides it below 1024px.
 * - `priority` is reserved for the first hero image (eager + high priority).
 * - width/height come from the manifest to reserve space and avoid layout shift.
 */
export default function ResponsiveImage({
  image,
  focal = '50% 50%',
  focalMobile,
  priority = false,
  decorative = false,
  className,
}) {
  const meta = image.publicPath ? image : manifest[image.file];
  const src = image.publicPath
    ? `${IMAGE_BASE}${image.publicPath.split('/').map(encodeURIComponent).join('/')}`
    : `${IMAGE_BASE}${meta.file}`;

  return (
    <img
      className={className}
      src={src}
      width={meta.width}
      height={meta.height}
      alt={decorative ? '' : image.alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      style={{ '--focal': focal, '--focal-sm': focalMobile ?? focal }}
    />
  );
}

/** Logo from src/assets/logos. */
export function Logo({ logo, className, width, height }) {
  return (
    <img
      className={className}
      src={logo.src}
      alt={logo.alt}
      width={width ?? logo.width}
      height={height ?? logo.height}
      decoding="async"
    />
  );
}
