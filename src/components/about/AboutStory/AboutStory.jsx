import { useRevealOnScroll } from '../../../hooks/useScroll';
import './AboutStory.css';

export default function AboutStory({ groupPage }) {
  const [storyRef, storyVisible] = useRevealOnScroll(0.08);

  return (
    <section
      ref={storyRef}
      className={`sram-about-story sram-reveal ${storyVisible ? 'is-visible' : ''}`}
      aria-label="Who we are"
    >
      <div className="sram-about-story-inner">
        <div className="sram-about-thread-row">
          <div className="sram-about-thread-left">
            <span className="sram-about-thread" aria-hidden="true" />
            <span className="sram-about-story-tag"> Who we are</span>
          </div>
          <span className="sram-about-story-top-label">Our identity</span>
        </div>

        <h2
          style={{ '--stagger': 0 }}
          className="sram-about-story-heading sram-stagger"
        >
          Ayurvedic wellness is not one thing. It is a way of living.
        </h2>
      </div>

      {/* Cinematic Story Strip (Right card image) */}
      <div className="sram-about-strip">
        <img
          src={groupPage ? '/images/about/herbs.webp' : '/images/home/advance-2.png'}
          alt={groupPage ? 'Turmeric, cardamom and cloves on a wooden spoon' : 'Preventive Ayurvedic Care'}
          className="sram-about-strip-img"
        />
        <div className="sram-about-strip-shade" aria-hidden="true" />
        <div className="sram-about-strip-inner">
          <div
            style={{ '--stagger': 1 }}
            className="sram-about-strip-card sram-stagger"
          >
            <span className="sram-about-forward-tag">
              The art of daily care
            </span>
            <h3 className="sram-about-strip-statement">
              Preventive Ayurvedic Care.
            </h3>
            <p className="sram-about-strip-desc">
              Everyday Ayurvedic health care, rooted in wisdom and natural
              ingredients.
            </p>
            <div className="sram-about-strip-meta">
              <span
                className="sram-about-strip-link"
                role="link"
                aria-disabled="true"
              >
                Explore organic food →
              </span>
              <span className="sram-about-strip-sublabel">
                Organic Food &amp; Nutrition
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Left panel & Bottom strip (Dark Navy Band) */}
      <div className="sram-about-forward-band">
        <div
          style={{ '--stagger': 2 }}
          className="sram-about-forward sram-stagger"
        >
          <div className="sram-about-forward-left">
            <span className="sram-about-forward-tag">The company</span>
            <h3 className="sram-about-forward-title">Sram India Ayush</h3>
            <span className="sram-about-forward-small">Private Limited</span>
          </div>
          <div className="sram-about-forward-right">
            <p className="sram-about-forward-desc">
              Sram India Ayush is an Ayurvedic wellness company, bringing the
              richness of Ayurveda closer to modern life through preventive
              wellness and conscious nutrition.
            </p>
            <span className="sram-about-forward-vision">
              Our vision, for every home
            </span>
          </div>
        </div>

        <div className="sram-about-story-bottom-strip">
          <p className="sram-about-story-bottom-text">
            Two expressions, one philosophy.
          </p>
        </div>
      </div>
    </section>
  );
}
