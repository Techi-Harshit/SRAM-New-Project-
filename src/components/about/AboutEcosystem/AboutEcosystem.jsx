import { useState } from 'react';
import { useRevealOnScroll } from '../../../hooks/useScroll';
import './AboutEcosystem.css';

const COMMITMENT_STEPS = [
  {
    id: 'ingredients',
    stepTitle: 'Step 01: Ingredients',
    stepText: 'What goes into your Ayurvedic supplement, and why.',
    cardLabel: '01 / Ingredients',
    headline: 'Know every ingredient in your supplement.',
    text: 'Each Sram India Ayush Ayurvedic supplement lists its herbs clearly, so you can see what goes in and why it is included.',
    image: '/images/industries/health.png',
  },
  {
    id: 'understanding',
    stepTitle: 'Step 02: Understanding',
    stepText: 'How each herb is traditionally used.',
    cardLabel: '02 / Understanding',
    headline: 'Understand each herb before you buy.',
    text: 'Learn the traditional use of popular Ayurvedic herbs like tulsi and ashwagandha, explained in plain words with no medical claims.',
    image: '/images/home/nurture-3.png',
    groupImage: '/images/about/herb-preparation.jpg',
    mobileImage: '/images/about/understanding-herbs.png',
  },
  {
    id: 'quality-care',
    stepTitle: 'Step 03: Quality & care',
    stepText: 'How each Ayurvedic product is prepared and checked.',
    cardLabel: '03 / Quality & care',
    headline: 'Quality from preparation to packing.',
    text: 'Every Ayurvedic wellness product is prepared, checked and packed with care, from start to finish.',
    image: '/images/home/advance-2.png',
    groupImage: '/images/about/quality-lab.webp',
  },
];

export default function AboutEcosystem({ groupPage }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [ref, isVisible] = useRevealOnScroll(0.08);

  return (
    <section
      id="commitment-quality"
      ref={ref}
      className={`sram-about-eco sram-reveal ${isVisible ? 'is-visible' : ''}`}
      aria-label="Our commitment to quality"
    >
      <div className="sram-about-eco-inner">
        <div className="sram-about-eco-header">
          <span className="sram-about-eco-kicker">
             Our commitment to quality
          </span>
          <span className="sram-about-eco-top-label">Beyond the label</span>
        </div>

        <h2
          style={{ '--stagger': 0 }}
          className="sram-about-eco-heading sram-stagger-left"
        >
          There should be more to an Ayurvedic product than its promise.
        </h2>

        <p
          style={{ '--stagger': 0 }}
          className="sram-about-eco-sublabel sram-stagger-left"
        >
          The anatomy of trust in Ayurvedic products
        </p>

        <div
          style={{ '--stagger': 1 }}
          className="sram-eco-matrix sram-stagger-right"
        >
          {COMMITMENT_STEPS.map((item, idx) => {
            const isActive = idx === activeIdx;
            const rowClass = isActive
              ? 'has-active-right'
              : 'sram-eco-row-compact';

            return (
              <div
                key={item.id}
                className={`sram-eco-row sram-eco-row-${idx} ${rowClass}`}
              >
                <button
                  type="button"
                  className={`sram-eco-cell ${isActive ? 'is-selected' : ''}`}
                  onClick={() => setActiveIdx(idx)}
                  aria-expanded={isActive}
                >
                  <span className="sram-eco-cell-num">{item.cardLabel}</span>
                  <span className="sram-eco-cell-title">{item.stepTitle}</span>
                  <span className="sram-eco-cell-text">{item.stepText}</span>
                </button>

                {isActive ? (
                  <article className="sram-eco-card is-active">
                    <picture>
                      {item.mobileImage && (
                        <source media="(max-width: 767px)" srcSet={item.mobileImage} />
                      )}
                      <img
                        src={groupPage && item.groupImage ? item.groupImage : item.image}
                        alt={item.headline}
                        className="sram-eco-card-img"
                      />
                    </picture>
                    <div className="sram-eco-card-scrim" aria-hidden="true" />
                    <div className="sram-eco-card-body">
                      <span className="sram-eco-card-num">{item.cardLabel}</span>
                      <h3 className="sram-eco-card-title">{item.headline}</h3>
                      <p className="sram-eco-card-desc">{item.text}</p>
                    </div>
                  </article>
                ) : (
                  <button
                    type="button"
                    className="sram-eco-cell sram-eco-cell-detail"
                    onClick={() => setActiveIdx(idx)}
                  >
                    <h3 className="sram-eco-cell-title">{item.headline}</h3>
                    <p className="sram-eco-cell-text">{item.text}</p>
                  </button>
                )}
              </div>
            );
          })}
        </div>

        <div className="sram-about-eco-bottom">
          <h2 className="sram-about-eco-bottom-heading">
            Trust is something we earn, one ingredient at a time.
          </h2>
          <p className="sram-about-eco-footnote">
            Informed choices. Conscious Ayurvedic wellness.
          </p>
        </div>
      </div>
    </section>
  );
}
