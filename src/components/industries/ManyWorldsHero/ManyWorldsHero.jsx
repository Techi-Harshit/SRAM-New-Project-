import { useRevealOnScroll } from '../../../hooks/useScroll';
import './ManyWorldsHero.css';

export default function ManyWorldsHero() {
  const [heroRef, heroVisible] = useRevealOnScroll({
    threshold: 0.08,
    once: true,
  });

  return (
    <header
      ref={heroRef}
      className={`sram-ind-hero sram-reveal ${heroVisible ? 'is-visible' : ''}`}
    >
      <div className="sram-ind-hero-inner">
        <p className="sram-ind-breadcrumb sram-ind-tablet-only">HOME / OUR INDUSTRIES</p>
        <h1
          style={{ '--stagger': 0 }}
          className="sram-ind-hero-title sram-stagger-left"
        >
          Eight industries, one group
        </h1>
        <p
          style={{ '--stagger': 1 }}
          className="sram-ind-hero-sub sram-stagger-left"
        >
          Independent enterprises across India, working together.
        </p>
      </div>
    </header>
  );
}
