import { useRevealOnScroll } from '../../../hooks/useScroll';
import './DirectionSection.css';

const STEPS = [
  {
    number: '01',
    title: 'Think ahead.',
    description:
      'New technologies in lightweight steel and electric mobility, built for lasting value across India. ',
    stepClass: 'step-1',
  },
  {
    number: '02',
    title: 'Grow responsibly.',
    description:
      ' Biogas, CBG and green lead manufacturing, supporting sustainable growth in India. ',
    stepClass: 'step-2',
  },
  {
    number: '03',
    title: 'Move together.',
    description:
      ' Vipul Enterprises and SRAM India Logam partner for lead, with electric buses on lease from State Transport Corporations. ',
    stepClass: 'step-3',
  },
];

export default function DirectionSection() {
  const [sectionRef, isVisible] = useRevealOnScroll();

  return (
    <section
      id="direction"
      ref={sectionRef}
      className={`sram-direction sram-reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="sram-direction-inner">
        <p className="sram-direction-index">03 / OUR DIRECTION</p>
        <h2
          style={{ '--stagger': 0 }}
          className="sram-direction-heading sram-stagger-left"
        >
          <span>Progress is more</span>
          <span>than growth.</span>
        </h2>

        <div className="sram-direction-stage">
          <img
            src="/images/home/progress-thread.svg"
            alt=""
            className="sram-direction-thread"
            aria-hidden="true"
          />
          <div className="sram-direction-vertical-line" aria-hidden="true" />

          <div className="sram-direction-grid">
            {STEPS.map((step, idx) => (
              <article
                key={step.number}
                style={{ '--stagger': idx + 1 }}
                className={`sram-direction-card ${step.stepClass} ${
                  idx === 0
                    ? 'sram-stagger-left'
                    : idx === 2
                    ? 'sram-stagger-right'
                    : 'sram-stagger'
                }`}
              >
                <span className="sram-direction-num">{step.number}</span>
                <h3 className="sram-direction-title">{step.title}</h3>
                <p className="sram-direction-desc">{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
