import { useState } from 'react';
import { useRevealOnScroll } from '../../../hooks/useScroll';
import './AboutHorizon.css';

const PANELS = [
  {
    id: 'inherited',
    caption: 'Inherited wisdom',
    compactLabel: 'Vision',
    text: 'Centuries of Ayurvedic wisdom.',
    image: '/images/home/hero-04.webp',
  },
  {
    id: 'contemporary',
    caption: 'Contemporary living',
    compactLabel: 'Mission',
    text: 'Everyday Ayurveda in a changing world.',
    image: '/images/home/hero-03.webp',
  },
  {
    id: 'purposeful-care',
    caption: 'Conscious formulation',
    compactLabel: 'Values',
    text: 'Modern standards, natural roots.',
    image: '/images/home/hero-07.webp',
  },
];

export default function AboutHorizon() {
  const [activeId, setActiveId] = useState('inherited');
  const [ref, isVisible] = useRevealOnScroll(0.08);

  return (
    <section
      id="why-we-began"
      ref={ref}
      className={`sram-about-horizon sram-reveal ${isVisible ? 'is-visible' : ''}`}
      aria-label="Why we began"
    >
      <div className="sram-about-horizon-inner">
        <div className="sram-about-horizon-header">
          <span className="sram-about-horizon-num">03 / WHAT GUIDES US</span>
          <span className="sram-about-horizon-top-label">Our purpose</span>
        </div>

        <h2
          style={{ '--stagger': 0 }}
          className="sram-about-horizon-heading sram-stagger-left"
        >
          Purpose has a direction.
        </h2>

        <p
          style={{ '--stagger': 0 }}
          className="sram-about-horizon-sublabel sram-stagger-left"
        >
          Two worlds, one shared root.
        </p>

        <div
          style={{ '--stagger': 1 }}
          className="sram-about-horizon-accordion sram-stagger-scale"
          role="group"
          aria-label="Why we began"
        >
          {PANELS.map((item, index) => {
            const isActive = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                aria-expanded={isActive}
                className={`sram-about-horizon-panel ${isActive ? 'is-active' : ''}`}
                onClick={() => setActiveId(item.id)}
              >
                <div className="sram-about-horizon-media">
                  <img
                    src={item.image}
                    alt={item.caption}
                    className="sram-about-horizon-bg"
                    decoding="async"
                  />
                  <div className="sram-about-horizon-shade" aria-hidden="true" />
                </div>

                <div className="sram-about-horizon-content">
                  <div className="sram-about-horizon-top">
                    <span className="sram-about-horizon-num">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="sram-about-horizon-name">{item.compactLabel}</span>
                  </div>
                  {!isActive && (
                    <span className="sram-about-horizon-explore">EXPLORE ↗</span>
                  )}

                  <div
                    className={
                      isActive
                        ? 'sram-about-horizon-details sram-animate-swap'
                        : 'sram-about-horizon-collapsed'
                    }
                  >
                    <p
                      className={
                        isActive
                          ? 'sram-about-horizon-title'
                          : 'sram-about-horizon-collapsed-text'
                      }
                    >
                      {item.text}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div
          style={{ '--stagger': 2 }}
          className="sram-about-horizon-closing sram-stagger"
        >
          <h3 className="sram-about-horizon-title">
            The wisdom remained. Our lives changed.
          </h3>
          <p className="sram-about-horizon-desc">
            Ayurveda is a traditional knowledge system that still holds meaning
            as our habits and lifestyles change.
          </p>
        </div>
      </div>
    </section>
  );
}
