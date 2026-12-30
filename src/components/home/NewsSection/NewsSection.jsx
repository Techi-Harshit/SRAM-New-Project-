import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X } from 'lucide-react';
import { useRevealOnScroll } from '../../../hooks/useScroll';
import './NewsSection.css';

const NEWS_ITEMS = [
  {
    id: '01',
    tag: 'PRESS RELEASE',
    title: 'Corporate announcements',
    meta: 'SRAM India Group · Corporate Communications',
    summary:
      'SRAM India Group continues to strengthen its multi-sector presence with coordinated investments in infrastructure, clean mobility, and sustainable enterprise across domestic and international markets.',
    image: '/images/home/group-campus.webp',
    caption: 'SRAM INDIA DEVELOPERS',
  },
  {
    id: '02',
    tag: 'INDUSTRY INSIGHTS',
    title: 'Expanding clean energy & EV capabilities',
    meta: 'SRAM India Csepel EV · Mobility & Energy',
    summary:
      'Through Csepel EV and Elpro Automotive Vehicles, the group is advancing practical electric mobility solutions designed for efficiency and long-term reliability.',
    image: '/images/home/advance-2.webp',
    caption: 'CSEPEL EV & ELPRO',
  },
  {
    id: '03',
    tag: 'GROUP UPDATES',
    title: 'Community & social welfare initiatives',
    meta: 'OM Charitable Trust · Social Impact',
    summary:
      'OM Charitable Trust leads ongoing programs in education, community health, and grassroots support alongside the group’s commercial verticals.',
    image: '/images/home/community.webp',
    caption: 'OM CHARITABLE TRUST',
  },
  {
    id: '04',
    tag: 'TECHNOLOGY',
    title: 'Digital transformation & engineering',
    meta: 'SRAM India Innovations · Technology',
    summary:
      'SRAM India Innovations builds connected digital systems, precision hardware, and automation solutions that unify operations across all twelve group companies.',
    image: '/images/home/news-2.webp',
    caption: 'SRAM INDIA INNOVATIONS',
  },
  {
    id: '05',
    tag: 'INFRASTRUCTURE',
    title: 'New developments in built environment',
    meta: 'SRAM India Developers · Construction',
    summary:
      'SRAM India Developers focuses on resilient urban infrastructure and modern commercial spaces built for evolving regional needs.',
    image: '/images/home/build-1.webp',
    caption: 'BUILT ENVIRONMENT',
  },
  {
    id: '06',
    tag: 'CLEAN MOBILITY',
    title: 'Next-generation electric vehicle platforms',
    meta: 'Elpro Automotive Vehicles · R&D',
    summary:
      'Dedicated engineering teams test and refine high-efficiency drivetrains and battery systems for commercial and urban mobility.',
    image: '/images/home/ev-research.webp',
    caption: 'ELPRO AUTOMOTIVE',
  },
  {
    id: '07',
    tag: 'HOSPITALITY',
    title: 'Destination experiences at Snowhill Resorts',
    meta: 'Snowhill Resorts · Hospitality',
    summary:
      'Snowhill Resorts curates calm, nature-led hospitality rooted in local culture and attentive service.',
    image: '/images/home/resort.webp',
    caption: 'SNOWHILL RESORTS',
  },
  {
    id: '08',
    tag: 'GLOBAL TRADE',
    title: 'Strengthening international partnerships',
    meta: 'SRAM India Commodity · Global Trade',
    summary:
      'SRAM India Commodity and Swatex Excel expand cross-border trade corridors with transparent governance and dependable logistics.',
    image: '/images/home/trade.webp',
    caption: 'GLOBAL TRADE',
  },
];

export default function NewsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [isSliding, setIsSliding] = useState(false);
  const [slideDistance, setSlideDistance] = useState(0);
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const [sectionRef, isVisible] = useRevealOnScroll();
  const navigate = useNavigate();
  const trackRef = useRef(null);
  const touchStartRef = useRef(null);

  const total = NEWS_ITEMS.length;
  const activeItem = NEWS_ITEMS[activeIndex];
  const railItems = Array.from({ length: 4 }, (_, offset) =>
    NEWS_ITEMS[(activeIndex + offset) % total]
  );
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setIsReducedMotion(mediaQuery.matches);

    updatePreference();
    mediaQuery.addEventListener('change', updatePreference);

    return () => mediaQuery.removeEventListener('change', updatePreference);
  }, []);

  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [modalOpen]);

  const handleNext = useCallback(() => {
    if (isSliding) return;

    if (isReducedMotion || window.matchMedia('(min-width: 768px) and (max-width: 1024px)').matches) {
      setActiveIndex((prev) => (prev + 1) % total);
      return;
    }

    const track = trackRef.current;
    const firstCard = track?.querySelector('.sram-news-folio');
    if (!track || !firstCard) return;

    const gap = parseFloat(window.getComputedStyle(track).gap) || 0;
    setSlideDistance(firstCard.getBoundingClientRect().width + gap);

    setIsSliding(true);
  }, [isReducedMotion, isSliding, total]);

  const handlePrev = () => {
    if (isSliding) return;
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleTransitionEnd = (event) => {
    if (
      event.target !== event.currentTarget ||
      event.propertyName !== 'transform'
    ) {
      return;
    }

    setActiveIndex((prev) => (prev + 1) % total);
    setIsSliding(false);
  };

  const handleTouchStart = (event) => {
    touchStartRef.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    const startX = touchStartRef.current;
    const endX = event.changedTouches[0].clientX;
    touchStartRef.current = null;

    if (startX === null) return;
    const distance = startX - endX;
    if (distance > 50) handleNext();
    if (distance < -50) handlePrev();
  };

  return (
    <section
      id="news-media"
      ref={sectionRef}
      className={`sram-news sram-reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="sram-news-inner">
        <p className="sram-news-index">04 / NEWS &amp; MEDIA</p>
        <h2
          style={{ '--stagger': 0 }}
          className="sram-news-heading sram-stagger-left"
        >
          In the headlines.
        </h2>
        <p
          style={{ '--stagger': 1 }}
          className="sram-news-sub sram-stagger-left"
        >
          News, announcements and media coverage.
        </p>

        {/* Editorial 3-Folio Rail */}
        <div
          style={{ '--stagger': 2 }}
          className="sram-news-rail sram-stagger-right"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={() => {
            touchStartRef.current = null;
          }}
        >
          <div
            ref={trackRef}
            className="sram-news-track"
            style={{
              transform: isSliding
                ? `translate3d(-${slideDistance}px, 0, 0)`
                : 'translate3d(0, 0, 0)',
              transition: isSliding ? 'transform 700ms ease' : 'none',
            }}
            onTransitionEnd={handleTransitionEnd}
          >
            {railItems.map((item, offset) => {
              const isFeatured = offset === 0;
              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={isSliding}
                  className={`sram-news-folio ${
                    isFeatured ? 'is-featured' : 'is-side'
                  } ${!isFeatured ? `is-side-${offset}` : ''}`}
                  onClick={() =>
                    isFeatured
                      ? setModalOpen(true)
                      : setActiveIndex((index) => (index + offset) % total)
                  }
                  aria-label={
                    isFeatured
                      ? `Open full story ${item.id}: ${item.title}`
                      : `View story ${item.id}: ${item.title}`
                  }
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="sram-news-img"
                  />
                  <div
                    className={`sram-news-shade ${
                      isFeatured ? '' : 'is-darker'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="sram-news-folio-num">{item.id}</span>
                  {isFeatured && (
                    <span className="sram-news-folio-cap">{item.caption}</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Story Meta */}
        <div
          key={activeItem.id}
          className="sram-news-details sram-animate-swap"
        >
          <div className="sram-news-meta-row">
            <p className="sram-news-tag">{activeItem.tag}</p>
            <span className="sram-news-counter">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(total).padStart(2, '0')}
            </span>
          </div>
          <h3 className="sram-news-title">{activeItem.title}</h3>
          <p className="sram-news-meta">{activeItem.meta}</p>
          <p className="sram-news-summary">{activeItem.summary}</p>

          <button
            type="button"
            className="sram-news-read sram-touch-target"
            onClick={() => setModalOpen(true)}
          >
            <span>Read full story</span>
            <span aria-hidden="true">→</span>
          </button>

          <div className="sram-news-nav">
            <button
              type="button"
              className="sram-news-btn"
              onClick={handlePrev}
              aria-label="Previous story"
            >
              ←
            </button>
            <span className="sram-news-counter">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(total).padStart(2, '0')}
            </span>
            <button
              type="button"
              className="sram-news-btn"
              onClick={handleNext}
              aria-label="Next story"
            >
              →
            </button>
          </div>

          <button
            type="button"
            className="sram-news-all sram-touch-target"
            onClick={() => navigate('/news')}
          >
            <span>View all news &amp; media</span>
            <span aria-hidden="true">↗</span>
          </button>
        </div>
      </div>

      {/* Story Reader Modal */}
      {modalOpen && (
        <div
          className="sram-news-modal-backdrop"
          onClick={() => setModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
        >
          <div
            className="sram-news-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="sram-news-modal-close"
              onClick={() => setModalOpen(false)}
              aria-label="Close story"
            >
              <X size={20} />
            </button>

            <div className="sram-news-modal-media">
              <img src={activeItem.image} alt={activeItem.title} />
              <span className="sram-news-modal-num">{activeItem.id}</span>
            </div>

            <div className="sram-news-modal-body">
              <p className="sram-news-tag">{activeItem.tag}</p>
              <h3 className="sram-news-modal-title">{activeItem.title}</h3>
              <p className="sram-news-meta">{activeItem.meta}</p>
              <p className="sram-news-modal-summary">{activeItem.summary}</p>

              <div className="sram-news-modal-nav">
                <button
                  type="button"
                  className="sram-news-btn"
                  onClick={handlePrev}
                  aria-label="Previous story"
                >
                  ←
                </button>
                <span className="sram-news-counter">
                  {String(activeIndex + 1).padStart(2, '0')} /{' '}
                  {String(total).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  className="sram-news-btn"
                  onClick={handleNext}
                  aria-label="Next story"
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
