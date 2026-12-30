import { useRevealOnScroll } from '../../../hooks/useScroll';
import './PhilosophySection.css';

const PILLARS = [
  {
    title: 'BUILD',
    image: '/images/home/build-steel.webp',
    variant: 'tall',
  },
  {
    title: 'ADVANCE',
    image: '/images/home/car.webp',
    variant: 'offset',
  },
  {
    title: 'NURTURE',
    image: '/images/home/nurture-3.webp',
    variant: 'tall',
  },
];

export default function PhilosophySection() {
  const [sectionRef, isVisible] = useRevealOnScroll();

  const handleDiscover = (e) => {
    e.preventDefault();
    const el = document.querySelector('#direction');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      className={`sram-philosophy sram-reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="sram-philosophy-inner">
        <p className="sram-philosophy-index">01 / THE GROUP</p>
        <h2
          style={{ '--stagger': 0 }}
          className="sram-philosophy-heading sram-stagger-left"
        >
          <span>Different paths.</span>
          <span>One purpose.</span>
        </h2>

        <div className="sram-philosophy-grid">
          {PILLARS.map((pillar, idx) => (
            <article
              key={pillar.title}
              style={{ '--stagger': idx + 1 }}
              className={`sram-pillar-card is-${pillar.variant} ${
                idx < 2 ? 'sram-stagger-left' : 'sram-stagger-right'
              }`}
            >
              <img
                src={pillar.image}
                alt={pillar.title}
                className="sram-pillar-img"
              />
              <div className="sram-pillar-caption">
                <span>{pillar.title}</span>
              </div>
            </article>
          ))}
        </div>

        <p
          style={{ '--stagger': 3 }}
          className="sram-philosophy-narrative sram-stagger-left"
        >
          SRAM India Group is an Indian group in lightweight steel construction, lead manufacturing, electric mobility, clean energy and Ayurveda, guided by Make in India. 
        </p>

        <blockquote
          style={{ '--stagger': 4 }}
          className="sram-philosophy-quote sram-stagger-right"
        >
          “Arise, awake and stop not till the goal is reached.”
        </blockquote>

        <a
          href="#direction"
          className="sram-philosophy-link sram-touch-target"
          onClick={handleDiscover}
        >
          <span>Discover the group</span>
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}
