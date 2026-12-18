import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ResponsiveImage from '../components/common/ResponsiveImage';
import Reveal from '../components/common/Reveal';
import SectionTitle from '../components/ui/SectionTitle';
import { IMAGES } from '../data/campusImages';
import { LIFE_AREAS, LIFE_INTRO } from '../data/lifeAtAais';
import styles from './Life.module.css';

const ALL = 'All';
const CATEGORIES = [ALL, ...new Set(IMAGES.gallery.map((item) => item.category))];

/**
 * Life at AAIS under the canopy: six areas as a ruled index on deep green,
 * then a filterable photo wall whose rows always fill the page width.
 */
export default function Life() {
  const [filter, setFilter] = useState(ALL);
  const [canScrollPrevious, setCanScrollPrevious] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const photosRef = useRef(null);
  const photos = IMAGES.gallery.filter((item) => filter === ALL || item.category === filter);

  useEffect(() => {
    const rail = photosRef.current;
    if (!rail) return undefined;

    const updateScrollState = () => {
      const maxScroll = rail.scrollWidth - rail.clientWidth;
      setCanScrollPrevious(rail.scrollLeft > 1);
      setCanScrollNext(maxScroll > 1 && rail.scrollLeft < maxScroll - 1);
    };

    rail.scrollLeft = 0;
    updateScrollState();
    rail.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState);

    return () => {
      rail.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, [filter]);

  const scrollPhotos = (direction) => {
    const rail = photosRef.current;
    if (rail) rail.scrollBy({ left: direction * rail.clientWidth * 0.85, behavior: 'smooth' });
  };

  return (
    <section id="life" className={`section ${styles.life}`} aria-labelledby="life-title">
      <div className="container">
        <SectionTitle
          id="life-title"
          index="05"
          kicker="Beyond the classroom"
          tone="dark"
          title={
            <>
              Life at <strong>AAIS</strong>
            </>
          }
          intro={LIFE_INTRO}
        />

        <ul className={styles.areas}>
          {LIFE_AREAS.map((area, index) => {
            const Icon = area.icon;
            return (
              <Reveal as="li" key={area.id} delay={(index % 3) * 80} className={styles.area}>
                <span className={styles.icon} aria-hidden="true">
                  <Icon strokeWidth={1.5} />
                </span>
                <p className={styles.label}>{area.label}</p>
                <h3 className={styles.areaTitle}>{area.title}</h3>
                <p>{area.text}</p>
              </Reveal>
            );
          })}
        </ul>

        <div className={styles.gallery}>
          <div className={styles.galleryHead}>
            <h3 className={styles.galleryTitle}>
              From the <em>gallery</em>
            </h3>
            <div className={styles.galleryTools}>
              <div className={styles.filters} role="group" aria-label="Filter gallery photos">
                {CATEGORIES.map((category) => (
                  <button
                    key={category}
                    type="button"
                    className={`${styles.filter} ${filter === category ? styles.filterActive : ''}`}
                    aria-pressed={filter === category}
                    onClick={() => setFilter(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>
              <div className={styles.galleryControls} role="group" aria-label="Gallery navigation">
                <button
                  type="button"
                  className={styles.galleryArrow}
                  aria-label="Show previous gallery photos"
                  aria-controls="life-gallery-photos"
                  disabled={!canScrollPrevious}
                  onClick={() => scrollPhotos(-1)}
                >
                  <ChevronLeft aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className={styles.galleryArrow}
                  aria-label="Show next gallery photos"
                  aria-controls="life-gallery-photos"
                  disabled={!canScrollNext}
                  onClick={() => scrollPhotos(1)}
                >
                  <ChevronRight aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          <ul
            ref={photosRef}
            id="life-gallery-photos"
            className={styles.photos}
            aria-label="Gallery photos"
            tabIndex={0}
          >
            {photos.map((item) => (
              <li key={item.image.file ?? item.image.publicPath} className={styles.photo}>
                <ResponsiveImage image={item.image} focal={item.focal} />
                <span className={styles.caption}>{item.category}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
