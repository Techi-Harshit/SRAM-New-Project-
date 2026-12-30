import { useRevealOnScroll } from '../../../hooks/useScroll';
import './AboutHero.css';

export default function AboutHero() {
  const [heroRef, heroVisible] = useRevealOnScroll({
    threshold: 0.05,
    once: true,
  });

  return (
    <section
      ref={heroRef}
      className={`sram-about-hero sram-reveal ${heroVisible ? 'is-visible' : ''}`}
      aria-label="About Sram India Ayush"
    >
      <div className="sram-about-hero-stage">
        <div className="sram-about-hero-photo">
          <img
            src="/images/home/build-1.png"
            alt="Ayurvedic knowledge"
          />
          <div className="sram-about-hero-shade" aria-hidden="true" />
        </div>

        <div
          style={{ '--stagger': 1 }}
          className="sram-about-hero-card sram-stagger"
        >
          <span className="sram-about-hero-edge" aria-hidden="true" />
          <p className="sram-about-hero-kicker">About Sram India Ayush</p>
          <h1 className="sram-about-hero-title">
            <span>We don&apos;t just sell Ayurvedic products.</span>
            <span>We share the knowledge behind them.</span>
          </h1>
          <h2 className="sram-about-hero-subhead">
            Ancient Ayurveda, explained for today.
          </h2>
          <p className="sram-about-hero-intro">
            Sram India Ayush is an Ayurvedic wellness company. We explain
            Ayurveda in plain English and offer natural, carefully selected
            Ayurvedic wellness products.
          </p>
          <a href="#why-we-began" className="sram-about-hero-link sram-touch-target">
            Learn why Sram India Ayush began →
          </a>
        </div>
      </div>

      <div
        style={{ '--stagger': 2 }}
        className="sram-about-hero-motto-wrap sram-stagger"
      >
        <span className="sram-about-bronze-rule" aria-hidden="true" />
        <p className="sram-about-motto">
          Knowledge first · Nature at heart · Ayurvedic wellness with purpose
        </p>
      </div>
    </section>
  );
}
