import { useRevealOnScroll } from '../../../hooks/useScroll';
import './CareersSection.css';

export default function CareersSection() {
  const [sectionRef, isVisible] = useRevealOnScroll({
    threshold: 0.15,
    once: false,
  });

  return (
    <section
      id="careers"
      ref={sectionRef}
      className={`sram-careers sram-reveal ${isVisible ? 'is-visible' : ''}`}
      aria-labelledby="careers-heading"
    >
      <div className="sram-careers-inner">
        <h2
          id="careers-heading"
          style={{ '--stagger': 0 }}
          className="sram-careers-heading sram-stagger-left"
        >
           Careers at SRAM India Group 
        </h2>

        <div
          style={{ '--stagger': 1 }}
          className="sram-careers-subrow sram-stagger-left"
        >
          <p className="sram-careers-subtitle">
            Build a career across construction, lead manufacturing, electric mobility, clean energy and Ayurveda wellness in India. 
          </p>
          <a
            href="#contact"
            className="sram-careers-explore"
            onClick={(e) => {
              e.preventDefault();
              const el = document.querySelector('#contact');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            <span>Explore careers</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="sram-careers-mosaic">
          <article
            style={{ '--stagger': 1 }}
            className="sram-career-tile is-large sram-stagger-left"
          >
            <img
              src="/images/home/careers-opportunity.webp"
              alt="Find your opportunity"
              className="sram-career-img"
              loading="lazy"
            />
            <div className="sram-career-overlay" aria-hidden="true" />
            <span className="sram-career-num">01</span>
            <div className="sram-career-content">
              <h3 className="sram-career-title">Find your opportunity</h3>
              <a
                href="#contact"
                className="sram-career-link"
                onClick={(e) => e.preventDefault()}
              >
                Career opportunities at SRAM India Group ↗
              </a>
            </div>
          </article>

          <div className="sram-careers-stack">
            <article
              style={{ '--stagger': 2 }}
              className="sram-career-tile is-medium sram-stagger-right"
            >
              <picture>
                <source media="(min-width: 641px)" srcSet="/images/home/careers-people-wide.webp" />
                <img
                  src="/images/home/careers-people.webp"
                  alt="People behind progress"
                  className="sram-career-img"
                  loading="lazy"
                />
              </picture>
              <div className="sram-career-overlay" aria-hidden="true" />
              <span className="sram-career-num">02</span>
              <div className="sram-career-content">
                <h3 className="sram-career-title">People behind progress</h3>
                <a
                  href="#contact"
                  className="sram-career-link"
                  onClick={(e) => e.preventDefault()}
                >
                  Life at SRAM India Group ↗
                </a>
              </div>
            </article>

            <article
              style={{ '--stagger': 3 }}
              className="sram-career-tile is-medium sram-stagger-right"
            >
              <picture>
                <source media="(min-width: 641px)" srcSet="/images/home/careers-growth-wide.webp" />
                <img
                  src="/images/home/careers-growth.webp"
                  alt="Grow beyond boundaries"
                  className="sram-career-img"
                  loading="lazy"
                />
              </picture>
              <div className="sram-career-overlay" aria-hidden="true" />
              <span className="sram-career-num">03</span>
              <div className="sram-career-content">
                <h3 className="sram-career-title">Grow beyond boundaries</h3>
                <a
                  href="#contact"
                  className="sram-career-link"
                  onClick={(e) => e.preventDefault()}
                >
                   Learning and culture at SRAM India Group ↗
                </a>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
