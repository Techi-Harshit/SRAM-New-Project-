import { useState } from 'react';
import { useRevealOnScroll } from '../../../hooks/useScroll';
import './AboutContinues.css';

const FIGURES = [
  {
    id: 'fig-1',
    image: '/images/industries/health.png',
    caption: 'Pressed herb specimen, a botanical record',
  },
  {
    id: 'fig-2',
    image: '/images/home/nurture-3.png',
    caption: 'Ayurvedic plants, up close',
  },
  {
    id: 'fig-3',
    image: '/images/home/advance-2.png',
    caption: 'Herbs and spices, prepared the traditional way.',
  },
  {
    id: 'fig-4',
    image: '/images/home/build-1.png',
    caption: 'Classical texts and the herbs they describe',
  },
];

const HUB_ITEMS = [
  {
    id: '01',
    title: '01 Know your ingredients',
    text: 'Common Ayurvedic herbs, their origins and traditional uses.',
  },
  {
    id: '02',
    title: '02 Understand your nature',
    text: 'Vata, pitta and kapha in traditional Ayurveda.',
  },
  {
    id: '03',
    title: '03 Live with the seasons',
    text: 'Ayurvedic diet through the year.',
  },
  {
    id: '04',
    title: '04 Make informed choices',
    text: 'Traditional uses and precautions for herbal products.',
  },
];

function HubGrid() {
  const [activeId, setActiveId] = useState('01');
  return (
    <>
      <div className="sram-about-cont-figures">
        {FIGURES.map((fig) => (
          <figure key={fig.id} className="sram-about-cont-figure">
            <div className="sram-about-cont-figure-img">
              <img src={fig.image} alt={fig.caption} />
            </div>
            <figcaption className="sram-about-cont-figure-caption">{fig.caption}</figcaption>
          </figure>
        ))}
      </div>
      <div className="sram-about-cont-topics">
        {HUB_ITEMS.map((item) => {
          const isActive = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              className={`sram-about-cont-topic ${isActive ? 'is-active' : ''}`}
              aria-pressed={isActive}
              onClick={() => setActiveId(item.id)}
            >
              <span className="sram-about-cont-topic-title">{item.title}</span>
              <span className="sram-about-cont-topic-text">{item.text}</span>
            </button>
          );
        })}
      </div>
      <hr className="sram-about-cont-rule" />
    </>
  );
}

export default function AboutContinues({ showHubGrid }) {
  const [ref, isVisible] = useRevealOnScroll(0.08);

  return (
    <section
      ref={ref}
      className={`sram-about-cont sram-reveal ${isVisible ? 'is-visible' : ''}`}
      aria-label="Beyond products"
    >
      <div className="sram-about-cont-top">
        <div className="sram-about-cont-header">
          <span className="sram-about-cont-tag">Beyond products</span>
          <span className="sram-about-cont-top-label">
            The living library
          </span>
        </div>

        <div className="sram-about-cont-top-row">
          <h2
            style={{ '--stagger': 0 }}
            className="sram-about-cont-heading sram-stagger-left"
          >
            Learn Ayurveda before you buy it.
          </h2>

          <p
            style={{ '--stagger': 1 }}
            className="sram-about-cont-bridge sram-stagger-right"
          >
            Good choices start with good information. The Ayurveda Hub covers the
            herbs, traditions and daily habits behind Ayurvedic wellness, so you
            understand a product before you decide to buy it.
          </p>
        </div>
      </div>

      <div className="sram-about-cont-horizon">
        <img
          src="/images/home/hero-bg.png"
          alt="The Ayurveda Hub"
          className="sram-about-cont-img"
        />
        <div className="sram-about-cont-shade" aria-hidden="true" />
        <div className="sram-about-cont-overlay">
          {showHubGrid && (
            <div className="sram-about-cont-hub-labels">
              <span className="sram-about-cont-hub-label">The Ayurveda Hub</span>
              <span className="sram-about-cont-hub-label">
                Read, learn, then decide
              </span>
            </div>
          )}
          <p className="sram-about-cont-future">
            {showHubGrid ? (
              'Ayurvedic herbs, explained before you use them.'
            ) : (
              <>
                The future is what<br />
                we build together.
              </>
            )}
          </p>
        </div>
      </div>

      <div
        style={{ '--stagger': 2 }}
        className="sram-about-cont-bottom sram-stagger"
      >
        {showHubGrid && <HubGrid />}

        <div className="sram-about-cont-sig">
          <p className="sram-about-cont-sig-motto">
            Learn Ayurvedic herbs before you choose.
          </p>
        </div>
      </div>
    </section>
  );
}
