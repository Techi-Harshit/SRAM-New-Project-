import { useState, useEffect } from 'react';
import { useRevealOnScroll } from '../../../hooks/useScroll';
import './LeadershipSection.css';

const LEADERS = [
  {
    id: '01',
    role: 'Founder',
    quote: 'Build for generations, not just for today.',
    perspective:
      'Laying enduring foundations across infrastructure, trade, and community welfare with a long-term view.',
    attribution: 'Founder  /  SRAM India Group',
  },
  {
    id: '02',
    role: 'Chairman',
    quote: 'Chairman of SRAM India Group with 46 years of business experience .',
    perspective:
      'Brought technologies from Australia, the UK, Canada and Serbia to India under Make in India.',
    attribution: 'Sunil Kumar Arora / Chairman / SRAM India Group',
  },
  {
    id: '03',
    role: 'Managing Director',
    quote: 'Every vertical thrives when people and innovation move together.',
    perspective:
      'Building operational excellence and shared capability across all eight industry verticals.',
    attribution: 'Managing Director  /  SRAM India Group',
  },
  {
    id: '04',
    role: 'Director',
    quote: 'Vandana Arora manages accounts and finance at SRAM India Group ',
    perspective:
      ' Over 20 years in the corporate sector, with a focus on corporate and social initiatives. ',
    attribution: 'Vandana Arora / Director / SRAM India Group ',
  },
  {
    id: '05',
    role: 'CEO',
    quote: 'Vipul Arora leads international business and exports as CEO of SRAM India Group ',
    perspective:
      'MBA from Cranfield University, England, and MSc in Business Analytics from ESCP Paris. ',
    attribution: ' Vipul Arora / CEO / SRAM India Group ',
  },
  {
    id: '06',
    role: 'Director',
    quote: 'Varun Arora leads marketing, administration and operations at SRAM India Group ',
    perspective:
      'Business graduate focused on long-term business strategy and organisational growth. ',
    attribution: 'Varun Arora / Director / SRAM India Group ',
  },
];

export default function LeadershipSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [phase, setPhase] = useState('vision'); // 'portrait' -> 'composition' -> 'vision'
  const [sectionRef, isVisible] = useRevealOnScroll(0.08);

  const current = LEADERS[activeIdx];
  const totalCount = LEADERS.length;

  useEffect(() => {
    if (!isVisible) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setPhase('vision');
      return;
    }

    setPhase('portrait');
    const t1 = setTimeout(() => setPhase('composition'), 320);
    const t2 = setTimeout(() => setPhase('vision'), 680);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [activeIdx, isVisible]);

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + totalCount) % totalCount);
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % totalCount);
  };

  // Show a sliding window of 4 tabs on desktop (matching Figma 01..04 / 03..06)
  const visibleStart = Math.min(Math.max(0, activeIdx - 1), totalCount - 4);
  const visibleTabs = LEADERS.slice(visibleStart, visibleStart + 4);

  return (
    <section
      id="leadership"
      ref={sectionRef}
      className={`sram-leadership sram-reveal ${isVisible ? 'is-visible' : ''} phase-${phase}`}
    >
      <div className="sram-leadership-inner">
        <div className="sram-leadership-header">
          <h2 className="sram-leadership-heading">Leadership at SRAM India Group </h2>
        </div>

        <div className="sram-leadership-stage">
          <div className="sram-leadership-copy">
            <p className="sram-leadership-count">
              {current.id} / {String(totalCount).padStart(2, '0')}
            </p>
            <blockquote className="sram-leadership-quote">
              {current.quote}
            </blockquote>
            <p className="sram-leadership-perspective">{current.perspective}</p>
            <p className="sram-leadership-author">{current.attribution}</p>
          </div>

          <div className="sram-leadership-visual">
            <img
              src="/images/home/leadership-portrait.png"
              alt={`${current.role} portrait`}
              className="sram-leadership-portrait"
            />
          </div>
        </div>

        <div className="sram-leadership-controls">
          <span className="sram-leadership-explore">EXPLORE PERSPECTIVES</span>
          <div className="sram-leadership-arrows">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous perspective"
            >
              ←
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next perspective"
            >
              →
            </button>
          </div>
        </div>

        <div
          className="sram-leadership-tabs"
          role="tablist"
          aria-label="Leadership roles"
        >
          {visibleTabs.map((leader) => {
            const idx = LEADERS.findIndex((item) => item.id === leader.id);
            const isActive = idx === activeIdx;
            return (
              <button
                key={leader.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`sram-leadership-tab ${isActive ? 'is-active' : ''}`}
                onClick={() => setActiveIdx(idx)}
              >
                <span>
                  {leader.id} &nbsp;{leader.role}
                </span>
                <span className="sram-leadership-tab-bar" aria-hidden="true" />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
