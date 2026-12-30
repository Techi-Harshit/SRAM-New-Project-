import { useState } from 'react';
import { useRevealOnScroll } from '../../../hooks/useScroll';
import './AboutTimeline.css';

const MILESTONES = [
  {
    date: '1976',
    name: 'Roots',
    eyebrow: 'THE EARLY ROOTS',
    title: 'An entrepreneurial beginning.',
    description: 'Chairman Sunil Kumar Arora began his career in textiles and uniform clothing in 1976.',
    source: 'SRAM India Logam — chairman profile',
  },
  {
    date: 'MAY 2021',
    name: 'Metals',
    eyebrow: '20 MAY / INDUSTRY',
    title: 'A step into metals.',
    description: 'SRAM India Logam Private Limited was incorporated, with a focus on non-ferrous metals.',
    source: 'company registration records via ZaubaCorp',
  },
  {
    date: 'AUG 2021',
    name: 'Ayush',
    eyebrow: '09 AUG / WELLNESS',
    title: 'Ancient wisdom, new enterprise.',
    description: 'SRAM India Ayush Private Limited was incorporated, bringing Ayurveda and wellness into focus.',
    source: 'ZaubaCorp and SRAM India Ayush',
  },
  {
    date: 'AUG 2021',
    name: 'Developers',
    eyebrow: '14 AUG / REAL ESTATE',
    title: 'Building new possibilities.',
    description: 'SRAM India Developers Private Limited was incorporated in the real estate sector.',
    source: 'company registration records via ZaubaCorp',
  },
];

export default function AboutTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = MILESTONES[activeIndex];
  const [ref, isVisible] = useRevealOnScroll(0.08);

  return (
    <section
      ref={ref}
      className={`sram-about-time sram-reveal ${isVisible ? 'is-visible' : ''}`}
      aria-label="Our journey"
    >
      <div className="sram-about-time-inner">
        <span className="sram-about-time-kicker">04 / OUR JOURNEY</span>
        <h2 className="sram-about-time-heading">Always moving forward.</h2>

        <div id="journey-details" className="sram-about-time-stage" aria-live="polite" aria-atomic="true">
          <p className="sram-about-time-year" key={active.date.slice(-4)}>{active.date.slice(-4)}</p>
          <div className="sram-about-time-copy" key={active.name}>
            <span className="sram-about-time-eyebrow">{active.eyebrow}</span>
            <h3 className="sram-about-time-title">{active.title}</h3>
            <p className="sram-about-time-desc">{active.description}</p>
            <p className="sram-about-time-source">Source: {active.source}</p>
          </div>
        </div>

        <p className="sram-about-time-track-label">THE NEXT CHAPTER IS ALWAYS AHEAD →</p>
        <ol className="sram-about-time-stairs">
          {MILESTONES.map((milestone, index) => (
            <li key={milestone.name} style={{ '--step-index': index }}>
              <button
                type="button"
                className={`sram-about-stair${index <= activeIndex ? ' is-reached' : ''}`}
                aria-pressed={index === activeIndex}
                aria-controls="journey-details"
                onClick={() => setActiveIndex(index)}
              >
                <span className="sram-about-stair-line" aria-hidden="true">
                  <span className="sram-about-stair-dot" />
                </span>
                <span className="sram-about-stair-year">{milestone.date}</span>
                <span className="sram-about-stair-label">{milestone.name}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
