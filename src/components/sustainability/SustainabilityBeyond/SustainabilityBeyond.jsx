import { useRevealOnScroll } from '../../../hooks/useScroll';
import './SustainabilityBeyond.css';

const PILLAR_TILES = [
  {
    id: 'resources',
    title: 'Waste to energy ',
    description:
      'Swatex Excel works on biogas, compressed biogas (CBG) and bio-fertilisers, turning waste into clean energy and farm inputs across India. ',
    image: '/images/sustainability/biogas.webp',
    variant: 'tall',
  },
  {
    id: 'human',
    title: ' Cleaner mobility and energy ',
    description:
      'SRAM India EV is set up to make electric buses, scooters and rickshaws, and an LNG station is being set up in Kala Amb. ',
    image: '/images/home/advance-mobility.webp',
    variant: 'stacked',
  },
  {
    id: 'generations',
    title: ' Factory-made construction ',
    description:
      'SRAM India Developers builds with light gauge steel framing, with components made in a factory and assembled on site. ',
    image: '/images/home/build-steel.webp',
    variant: 'stacked',
  },
];

export default function SustainabilityBeyond() {
  const [heroRef, heroVisible] = useRevealOnScroll(0.08);
  const [gridRef, gridVisible] = useRevealOnScroll(0.08);
  const [closingRef, closingVisible] = useRevealOnScroll(0.08);

  return (
    <div className="sram-sust-page">
      <div className="sram-sust-inner">
        {/* Masthead */}
        <header
          ref={heroRef}
          className={`sram-sust-header sram-reveal ${heroVisible ? 'is-visible' : ''}`}
        >
          <h1 className="sram-sust-title">
            <span> Responsible enterprise,</span>
            <span>built for tomorrow </span>
          </h1>
        </header>

        {/* Feature Image + Overlapping Dark Navy Card */}
        <section className="sram-sust-feature" aria-label="Sustainability vision">
          <div className="sram-sust-feature-media">
            <img
              src="/images/home/group-campus.webp"
              alt="Solar panels on the rooftops of an industrial campus"
            />
          </div>

          <div className="sram-sust-feature-card">
            <h2 className="sram-sust-card-title">
              Sustainable growth across SRAM India Group's businesses 
            </h2>
            <p className="sram-sust-card-desc">
               Clean energy and factory-made construction, grown with responsibility across India. 
            </p>
          </div>
        </section>

        {/* 3-Tile Asymmetric Editorial Mosaic */}
        <section
          ref={gridRef}
          className={`sram-sust-mosaic sram-reveal ${gridVisible ? 'is-visible' : ''}`}
          aria-label="Sustainability pillars"
        >
          <article
            style={{ '--stagger': 1 }}
            className="sram-sust-tile is-tall sram-stagger-left"
          >
            <img
              src={PILLAR_TILES[0].image}
              alt={PILLAR_TILES[0].title}
              className="sram-sust-tile-img"
            />
            <div className="sram-sust-tile-overlay" aria-hidden="true" />
            <div className="sram-sust-tile-content">
              <h3 className="sram-sust-tile-title">{PILLAR_TILES[0].title}</h3>
              <p className="sram-sust-tile-desc">
                {PILLAR_TILES[0].description}
              </p>
            </div>
          </article>

          <div className="sram-sust-mosaic-right">
            {PILLAR_TILES.slice(1).map((tile, idx) => (
              <article
                key={tile.id}
                style={{ '--stagger': idx + 2 }}
                className="sram-sust-tile is-stacked sram-stagger-right"
              >
                <img
                  src={tile.image}
                  alt={tile.title}
                  className="sram-sust-tile-img"
                />
                <div className="sram-sust-tile-overlay" aria-hidden="true" />
                <div className="sram-sust-tile-content">
                  <h3 className="sram-sust-tile-title">{tile.title}</h3>
                  <p className="sram-sust-tile-desc">{tile.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Closing Editorial Statement */}
        <section
          ref={closingRef}
          className={`sram-sust-closing sram-reveal ${closingVisible ? 'is-visible' : ''}`}
        >
          <p className="sram-sust-closing-text">
             Progress that serves society, the environment and future generations. 
          </p>
        </section>
      </div>
    </div>
  );
}
