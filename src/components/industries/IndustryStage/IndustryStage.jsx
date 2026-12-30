import './IndustryStage.css';

export default function IndustryStage({
  industries,
  activeIndex,
  onSelect,
}) {
  const active = industries[activeIndex] || industries[0];
  const total = industries.length;

  const handlePrev = () => {
    onSelect((activeIndex - 1 + total) % total);
  };

  const handleNext = () => {
    onSelect((activeIndex + 1) % total);
  };

  return (
    <section
      id="industry-banner"
      className="sram-ind-stage"
      style={{ '--industry-index': activeIndex }}
      aria-label="Industries showcase"
    >
      <div className="sram-ind-stage-strip">
        {industries.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              className={`sram-ind-slice ${isActive ? 'is-active' : ''}`}
              data-industry={item.id}
              onClick={() => onSelect(idx)}
              aria-pressed={isActive}
              aria-label={`Select ${item.title}`}
            >
              <img
                src={item.image}
                alt={item.title}
                className="sram-ind-slice-img"
              />
              <div className="sram-ind-slice-shade" aria-hidden="true" />

              {isActive ? (
                <div className="sram-ind-slice-copy sram-animate-swap">
                  <span className="sram-ind-slice-num">{item.index}</span>
                  <h2 className="sram-ind-slice-title">{item.title}</h2>
                  <p className="sram-ind-slice-tagline">{item.tagline}</p>
                </div>
              ) : (
                <div className="sram-ind-slice-vertical">
                  <span className="sram-ind-slice-num sram-ind-tablet-only">{item.index}</span>
                  <span className="sram-ind-slice-vlabel">{item.title}</span>
                </div>
              )}
            </button>
          );
        })}
      </div>

      <a className="sram-ind-stage-link sram-ind-tablet-only" href="#industry-enterprises">
        Explore industry →
      </a>

      {/* Mobile Prev/Next Switcher */}
      <div className="sram-ind-mobile-controls">
        <button
          type="button"
          className="sram-ind-mobile-btn"
          onClick={handlePrev}
          aria-label="Previous industry"
        >
          ←
        </button>
        <span className="sram-ind-mobile-counter">
          {active.index} / {String(total).padStart(2, '0')}
        </span>
        <button
          type="button"
          className="sram-ind-mobile-btn"
          onClick={handleNext}
          aria-label="Next industry"
        >
          →
        </button>
      </div>
    </section>
  );
}
