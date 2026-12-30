import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './AboutLeadership.css';

const DIRECTORY = [
  {
    label: 'Sunil Kumar Arora, Chairman',
    image: '/images/home/leadership-portrait.png',
    role: 'Founder',
    heading: 'The foundations of enterprise.',
    description: 'Chairman Sunil Kumar Arora began his career in textiles and uniform clothing in 1976.',
  },
  {
    label: 'Illustrative leadership portrait 2',
    sampleLeft: 123,
    role: 'Managing Director',
    heading: 'One direction across businesses.',
    description: 'The managing director brings teams across the group’s eight industries together to share expertise and improve operations.',
  },
  {
    label: 'Illustrative leadership portrait 3',
    sampleLeft: 222,
    role: 'Finance',
    heading: 'Accounts and financial planning.',
    description: 'The finance team manages accounts and helps each business plan how to fund its work.',
  },
  {
    label: 'Illustrative leadership portrait 4',
    sampleLeft: 321,
    role: 'International business',
    heading: 'Connecting with global markets.',
    description: 'The international business team develops export opportunities and connects Indian producers with customers abroad.',
  },
  {
    label: 'Leadership profile 05',
    image: '/images/home/leadership-portrait.png',
    groupImage: '/images/about/factory.webp',
    role: 'Chairman',
    heading: 'Sunil Kumar Arora',
    description: 'The Chairman has brought technologies from Australia, the UK, Canada and Serbia to India under Make in India.',
  },
  {
    label: 'Leadership profile 06',
    sampleLeft: 123,
    groupImage: '/images/about/operations.webp',
    role: 'Operations',
    heading: 'From strategy to daily work.',
    description: 'The operations team coordinates marketing, administration and delivery across the group’s businesses.',
  },
  {
    label: 'Leadership profile 07',
    sampleLeft: 222,
    groupImage: '/images/about/community.webp',
    role: 'Community initiatives',
    heading: 'Supporting local communities.',
    description: 'The group’s social initiatives bring business teams and community partners together to support local needs.',
  },
  {
    label: 'Leadership profile 08',
    sampleLeft: 321,
    groupImage: '/images/about/technology.webp',
    role: 'Innovation',
    heading: 'Technology for field teams.',
    description: 'SRAM India Innovations develops disaster relief equipment, vehicles and field gear such as extendable tents.',
  },
];

const formatCount = (value) => String(value).padStart(2, '0');

export default function AboutLeadership({ groupPage }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const galleryRef = useRef(null);
  const activeEntry = DIRECTORY[activeIndex];

  const selectPortrait = useCallback((index, backwards = false) => {
    setActiveIndex(index);
    const gallery = galleryRef.current;
    const card = gallery.children[index];
    const cardBounds = card.getBoundingClientRect();
    const galleryBounds = gallery.getBoundingClientRect();
    const offset = backwards
      ? cardBounds.right - galleryBounds.right
      : cardBounds.left - galleryBounds.left;
    gallery.scrollTo({
      left: gallery.scrollLeft + offset,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  }, []);

  useEffect(() => {
    if (hovered || focused) return;

    const timer = window.setInterval(() => {
      if (document.hidden || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      selectPortrait((activeIndex + 1) % DIRECTORY.length);
    }, 4500);

    return () => window.clearInterval(timer);
  }, [activeIndex, hovered, focused, selectPortrait]);

  const move = (direction) => {
    selectPortrait((activeIndex + direction + DIRECTORY.length) % DIRECTORY.length, direction < 0);
  };

  return (
    <section
      id="leadership-management"
      className="sram-about-lead"
      aria-labelledby="about-leadership-heading"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      <div className="sram-about-lead-inner">
        <p className="sram-about-lead-kicker">Leadership &amp; Management</p>
        <h2 id="about-leadership-heading" className="sram-about-lead-heading">
          Different perspectives. One shared direction.
        </h2>
        <div className="sram-about-lead-controls">
          <output aria-live="polite" aria-label="Selected leadership portrait">
            {formatCount(activeIndex + 1)} / {formatCount(DIRECTORY.length)}
          </output>
          <button type="button" aria-label="Previous leadership portrait" onClick={() => move(-1)}>←</button>
          <button type="button" aria-label="Next leadership portrait" onClick={() => move(1)}>→</button>
        </div>

        <ul ref={galleryRef} className="sram-about-lead-content">
          {DIRECTORY.map((entry, index) => {
            const image = groupPage ? entry.groupImage ?? entry.image : entry.image;
            return (
              <li key={entry.label}>
                <button
                  type="button"
                  className="sram-about-lead-profile"
                  aria-label={entry.label}
                  aria-pressed={activeIndex === index}
                  onClick={() => selectPortrait(index, index < activeIndex)}
                >
                  {image ? (
                    <img src={image} alt="" />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="sram-about-lead-sample"
                      style={{ '--sample-x': `${entry.sampleLeft / (443 - 98) * 100}%` }}
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
        <p className="sram-about-lead-caption">Illustrative portrait / Group leadership</p>

        <div className="sram-about-lead-copy" aria-live="polite" aria-atomic="true">
          <div key={activeEntry.label} className="sram-about-lead-selection-copy">
            <p className="sram-about-lead-kicker">
              {formatCount(activeIndex + 1)} / {activeEntry.role}
            </p>
            <h3>{activeEntry.heading}</h3>
            <p>{activeEntry.description}</p>
          </div>
          <Link to="/#leadership">Explore divisional leadership ↗</Link>
        </div>
      </div>
    </section>
  );
}
