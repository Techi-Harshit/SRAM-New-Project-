import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useRevealOnScroll } from '../../../hooks/useScroll';
import './InvestorsPageContent.css';

const DISCLOSURES = [
  {
    id: 'profile',
    num: '01',
    title: 'Corporate profile',
    desc: 'Understand our structure and business portfolio.',
    detail:
      'SRAM India Group brings together operating enterprises across eight core sectors, united by disciplined governance and long-term capital stewardship.',
    to: '/companies',
    cta: 'View group companies',
  },
  {
    id: 'governance',
    num: '02',
    title: 'Governance',
    desc: 'Explore approved corporate governance information.',
    detail:
      'Our governance framework establishes clear board oversight, ethical standards, and accountability across all group businesses.',
    to: '/about#leadership-management',
    cta: 'Explore group leadership',
  },
  {
    id: 'financial',
    num: '03',
    title: 'Financial information',
    desc: 'Access approved reports and disclosures when available.',
    detail:
      'Approved financial statements and statutory disclosures are shared directly with institutional partners through our Investor Relations desk.',
    to: '/contact',
    cta: 'Request via Investor Relations',
  },
];

export default function InvestorsPageContent() {
  const [activeId, setActiveId] = useState('');

  const [heroRef, heroVisible] = useRevealOnScroll();
  const [glanceRef, glanceVisible] = useRevealOnScroll();
  const [infoRef, infoVisible] = useRevealOnScroll();
  const [ctaRef, ctaVisible] = useRevealOnScroll();

  return (
    <div className="sram-investors-page">
      {/* Full-Bleed Architectural Hero */}
      <section
        ref={heroRef}
        className={`sram-ip-hero sram-reveal ${heroVisible ? 'is-visible' : ''}`}
      >
        <img
          src="/images/home/build-1.png"
          alt="SRAM India Group enterprise architecture"
          className="sram-ip-hero-bg"
        />
        <div className="sram-ip-hero-overlay" aria-hidden="true" />
        <div className="sram-ip-container sram-ip-hero-content">
          <p
            style={{ '--stagger': 0 }}
            className="sram-ip-hero-eyebrow sram-stagger-left"
          >
            THE LONG VIEW / SRAM INDIA GROUP
          </p>
          <h1
            style={{ '--stagger': 1 }}
            className="sram-ip-hero-title sram-stagger-left"
          >
            <span>Value is built</span>
            <span>over time.</span>
          </h1>
          <p
            style={{ '--stagger': 2 }}
            className="sram-ip-hero-sub sram-stagger-left"
          >
            Distinct businesses. A shared perspective on long-term enterprise.
          </p>
        </div>
      </section>

      {/* The Group At A Glance */}
      <section
        ref={glanceRef}
        className={`sram-ip-glance sram-reveal ${glanceVisible ? 'is-visible' : ''}`}
      >
        <div className="sram-ip-container">
          <p
            style={{ '--stagger': 0 }}
            className="sram-ip-eyebrow sram-stagger-left"
          >
            THE GROUP AT A GLANCE
          </p>
          <h2
            style={{ '--stagger': 1 }}
            className="sram-ip-heading sram-stagger-left"
          >
            Diversity is our foundation.
          </h2>
          <p
            style={{ '--stagger': 2 }}
            className="sram-ip-glance-desc sram-stagger-right"
          >
            Our enterprises span industrial development, technology, mobility,
            wellness and other sectors. Explore the portfolio to understand the
            breadth of the group.
          </p>
          <Link to="/companies" className="sram-ip-glance-link sram-touch-target">
            <span>Explore our businesses</span>
            <span className="sram-ip-link-box" aria-hidden="true">
              ↗
            </span>
          </Link>
        </div>
      </section>

      {/* Information & Disclosures */}
      <section
        ref={infoRef}
        className={`sram-ip-disclosures sram-reveal ${infoVisible ? 'is-visible' : ''}`}
      >
        <div className="sram-ip-container">
          <p className="sram-ip-eyebrow">INFORMATION & DISCLOSURES</p>
          <h2 className="sram-ip-heading">A clearer view of the group.</h2>

          <ul className="sram-ip-list">
            {DISCLOSURES.map((item, idx) => {
              const isOpen = activeId === item.id;
              return (
                <li
                  key={item.id}
                  style={{ '--stagger': idx + 1 }}
                  className={`sram-ip-list-item ${
                    idx % 2 === 0 ? 'sram-stagger-left' : 'sram-stagger-right'
                  }`}
                >
                  <button
                    type="button"
                    className={`sram-ip-row-btn ${isOpen ? 'is-open' : ''}`}
                    aria-expanded={isOpen}
                    onClick={() => setActiveId(isOpen ? '' : item.id)}
                  >
                    <span className="sram-ip-row-num">{item.num}</span>
                    <div className="sram-ip-row-body">
                      <span className="sram-ip-row-title">
                        <span>{item.title}</span>
                        <span className="sram-ip-row-arrow" aria-hidden="true">
                          ↗
                        </span>
                      </span>
                      <span className="sram-ip-row-desc">{item.desc}</span>
                    </div>
                  </button>

                  {isOpen && (
                    <div className="sram-ip-row-expand">
                      <p>{item.detail}</p>
                      <Link to={item.to} className="sram-ip-row-action">
                        {item.cta} →
                      </Link>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Navy Investor Relations CTA Band */}
      <section
        ref={ctaRef}
        className={`sram-ip-cta sram-reveal ${ctaVisible ? 'is-visible' : ''}`}
      >
        <div className="sram-ip-container">
          <p className="sram-ip-eyebrow is-light">INVESTOR RELATIONS</p>
          <h2 className="sram-ip-cta-heading">Let’s look ahead together.</h2>
          <Link to="/contact" className="sram-ip-cta-link sram-touch-target">
            <span>Connect with our investor relations team</span>
            <span className="sram-ip-cta-box" aria-hidden="true">
              ↗
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
}
