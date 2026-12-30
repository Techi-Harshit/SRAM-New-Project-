import { useEffect, useRef, useState } from 'react';
import { useRevealOnScroll } from '../../../hooks/useScroll';
import './ConnectedEnterprise.css';

const SECTORS = [
  {
    id: 'construction',
    label: 'Construction & Engineering',
    companies: 'SRAM India Developers',
    description:
      'SRAM India Developers builds industrial, commercial, residential and institutional buildings with light gauge steel framing (LGSF) on an EPC model.',
    icon: '/icons/sector-construction.svg',
    posClass: 'pos-top',
  },
  {
    id: 'metals',
    label: 'Metals & Rare Earth',
    companies: 'SRAM India Logam · Nestenviron, Cambodia',
    description:
      'Vipul Enterprises manufactures 99.99% pure lead ingots at its factory in Kala Amb, Himachal Pradesh, and SRAM India Logam handles marketing and quality control. ',
    icon: '/icons/sector-metals.svg',
    posClass: 'pos-top-right',
  },
  {
    id: 'energy',
    label: 'Clean Energy & Mobility',
    companies: 'SRAM India Csepel EV · Elpro Automotive Vehicles',
    description:
      ' SRAM India EV is set up to manufacture electric buses, scooters and rickshaws, and an LNG station is being set up in Kala Amb. ',
    icon: '/icons/sector-energy.svg',
    posClass: 'pos-right',
  },
  {
    id: 'technology',
    label: 'Technology & Innovation',
    companies: 'SRAM India Innovations',
    description:
      'Sram India Innovations develops disaster relief equipment and vehicles, along with field products such as extendable tents and sleeping bags.',
    icon: '/icons/sector-tech.svg',
    posClass: 'pos-bottom-right',
  },
  {
    id: 'trading',
    label: 'Trading & Consulting',
    companies: 'SRAM India Commodity · Swatex Excel',
    description:
      ' SRAM India Commodity Private Limited trades safe, pure and reliable commodities for local and international markets. ',
    icon: '/icons/sector-trading.svg',
    posClass: 'pos-bottom',
  },
  {
    id: 'health',
    label: 'Health & Agri-Sciences',
    companies: 'SRAM India Ayush · Smart Anti-Toxic Nutrient Tech.',
    description:
      'SRAM India Ayush combines Ayurvedic knowledge with modern approaches, and runs Ayush Swasthya Kendra, a wellness and lifestyle centre. ',
    icon: '/icons/sector-health.svg',
    posClass: 'pos-bottom-left',
  },
  {
    id: 'hospitality',
    label: 'Hospitality',
    companies: 'Snowhill Resorts',
    description:
      'Sneh Basera is an eco-friendly resort on the banks of the Ganga in Haridwar, offering Ayurveda-based rejuvenation. ',
    icon: '/icons/sector-hospitality.svg',
    posClass: 'pos-left',
  },
  {
    id: 'welfare',
    label: 'Social Welfare',
    companies: 'OM Charitable Trust',
    description:
      'Swatex Excel turns waste into biogas and bio-fertilisers, supporting cleaner energy and responsible growth. Section: Progress is more than growth ',
    icon: '/icons/sector-welfare.svg',
    posClass: 'pos-top-left',
  },
];

export default function ConnectedEnterprise() {
  const [selectedId, setSelectedId] = useState('construction');
  const [sectionRef, isVisible] = useRevealOnScroll();
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const [isOrbitHovered, setIsOrbitHovered] = useState(false);
  const [isOrbitFocused, setIsOrbitFocused] = useState(false);
  const [isContentHovered, setIsContentHovered] = useState(false);
  const [isContentFocused, setIsContentFocused] = useState(false);
  const [isContentTouched, setIsContentTouched] = useState(false);
  const stageRef = useRef(null);
  const cardRefs = useRef([]);
  const phaseRef = useRef(0);
  const lastFrameRef = useRef(null);
  const activeIndexRef = useRef(0);

  const isPaused =
    isOrbitHovered ||
    isOrbitFocused ||
    isContentHovered ||
    isContentFocused ||
    isContentTouched ||
    isReducedMotion;
  const isPausedRef = useRef(isPaused);
  isPausedRef.current = isPaused;

  const activeSector =
    SECTORS.find((s) => s.id === selectedId) || SECTORS[0];

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setIsReducedMotion(mediaQuery.matches);

    updatePreference();
    mediaQuery.addEventListener('change', updatePreference);

    return () => mediaQuery.removeEventListener('change', updatePreference);
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || isReducedMotion) {
      cardRefs.current.forEach((card) => {
        card?.style.setProperty('--orbit-x', '0px');
        card?.style.setProperty('--orbit-y', '0px');
      });
      return undefined;
    }

    let frameId;
    let orbitMetrics = null;
    let centeredIndex = null;
    const mobileQuery = window.matchMedia('(max-width: 767px)');

    const measureOrbit = () => {
      const stageRect = stage.getBoundingClientRect();

      cardRefs.current.forEach((card) => {
        card?.style.setProperty('--orbit-x', '0px');
        card?.style.setProperty('--orbit-y', '0px');
      });

      const measuredCardRects = cardRefs.current.map((card) =>
        card.getBoundingClientRect()
      );
      const cardRect = measuredCardRects[0];
      const isMobile = mobileQuery.matches;
      const cardWidth = cardRect?.width || 196;
      const cardHeight = cardRect?.height || 48;
      const stageCenterX = stageRect.left + stageRect.width / 2;
      const stageCenterY = stageRect.top + stageRect.height / 2;
      const radiusX = isMobile
        ? stageRect.width / 2 - cardWidth / 2
        : stageRect.width / 2 - cardWidth / 2 - 12;
      const radiusY = isMobile
        ? stageRect.height / 2 - cardHeight / 2
        : stageRect.height / 2 - cardHeight / 2 - 12;

      orbitMetrics = {
        stageCenterX,
        stageCenterY,
        radiusX,
        radiusY,
        baseCenters: measuredCardRects.map((rect) => ({
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2,
        })),
      };
    };

    const applyOrbitPosition = () => {
      if (!orbitMetrics) return;

      const phase = phaseRef.current;
      let nextCenteredIndex = null;
      cardRefs.current.forEach((card, index) => {
        if (!card) return;

        const angle = (-90 + index * 45 + phase) * (Math.PI / 180);
        // Highlight only the small arc around the top center of the orbit.
        const isCentered = Math.sin(angle) <= -Math.cos(Math.PI / 36);
        card.toggleAttribute('data-orbit-centered', isCentered);
        if (isCentered) nextCenteredIndex = index;
        const targetX =
          orbitMetrics.stageCenterX + orbitMetrics.radiusX * Math.cos(angle);
        const targetY =
          orbitMetrics.stageCenterY + orbitMetrics.radiusY * Math.sin(angle);
        const baseCenter = orbitMetrics.baseCenters[index];

        card.style.setProperty(
          '--orbit-x',
          `${targetX - baseCenter.x}px`
        );
        card.style.setProperty(
          '--orbit-y',
          `${targetY - baseCenter.y}px`
        );
      });

      centeredIndex = nextCenteredIndex;
    };

    const animate = (timestamp) => {
      if (lastFrameRef.current === null) {
        lastFrameRef.current = timestamp;
      }

      const previouslyCentered = centeredIndex;
      if (!isPausedRef.current) {
        const elapsed = timestamp - lastFrameRef.current;
        phaseRef.current = (phaseRef.current + (elapsed / 48000) * 360) % 360;
        applyOrbitPosition();
      }

      // Let the centered card paint blue before switching the details.
      if (
        centeredIndex !== null &&
        centeredIndex === previouslyCentered &&
        centeredIndex !== activeIndexRef.current
      ) {
        activeIndexRef.current = centeredIndex;
        setSelectedId(SECTORS[centeredIndex].id);
      }

      lastFrameRef.current = timestamp;
      frameId = window.requestAnimationFrame(animate);
    };

    const updateOrbit = () => {
      measureOrbit();
      applyOrbitPosition();
    };

    const handleTransitionEnd = (event) => {
      if (event.target === stage) updateOrbit();
    };

    stage.setAttribute('data-orbit-rotating', '');
    updateOrbit();
    frameId = window.requestAnimationFrame(animate);
    window.addEventListener('resize', updateOrbit);
    stage.addEventListener('transitionend', handleTransitionEnd);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('resize', updateOrbit);
      stage.removeEventListener('transitionend', handleTransitionEnd);
      stage.removeAttribute('data-orbit-rotating');
    };
  }, [isReducedMotion]);

  return (
    <section
      id="businesses"
      ref={sectionRef}
      className={`sram-connected sram-reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="sram-network-background" aria-hidden="true">
        <span className="sram-network-node" style={{ '--node-delay': '0s' }} />
        <span className="sram-network-node" style={{ '--node-delay': '2s' }} />
        <span className="sram-network-node" style={{ '--node-delay': '4s' }} />
        <span className="sram-network-node" style={{ '--node-delay': '6s' }} />
      </div>

      <div className="sram-connected-inner">
        <p className="sram-connected-index">02 / OUR BUSINESSES</p>
        <h2
          style={{ '--stagger': 0 }}
          className="sram-connected-heading sram-stagger-left"
        >
          <span>Independent strengths.</span>
          <span>Collective ambition.</span>
        </h2>

        {/* Desktop Orbital Diagram */}
        <div
          style={{ '--stagger': 1 }}
          className="sram-orbit-stage sram-stagger-scale"
          ref={stageRef}
          onPointerEnter={(event) => {
            if (event.pointerType === 'mouse') setIsOrbitHovered(true);
          }}
          onPointerLeave={() => setIsOrbitHovered(false)}
          onPointerDown={() => setIsOrbitHovered(true)}
          onPointerUp={() => setIsOrbitHovered(false)}
          onPointerCancel={() => setIsOrbitHovered(false)}
          onFocusCapture={(event) => setIsOrbitFocused(event.target.matches(':focus-visible'))}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setIsOrbitFocused(false);
            }
          }}
        >
          <img
            src="/images/home/orbit-0.svg"
            alt=""
            className="sram-orbit-ring orbit-outer"
            aria-hidden="true"
          />
          <img
            src="/images/home/orbit-1.svg"
            alt=""
            className="sram-orbit-ring orbit-inner"
            aria-hidden="true"
          />

          <div className="sram-group-hub">
            <img
              src="/logo.jpeg"
              alt="SRAM India Group"
              className="sram-hub-logo"
            />
            <span className="sram-hub-label">SRAM INDIA</span>
          </div>

          {SECTORS.map((sector, index) => {
            const isActive = sector.id === selectedId;
            return (
              <button
                key={sector.id}
                ref={(element) => {
                  cardRefs.current[index] = element;
                }}
                type="button"
                className={`sram-sector-pill ${sector.posClass} ${isActive ? 'is-active' : ''}`}
                aria-pressed={isActive}
                onClick={() => {
                  if (stageRef.current?.hasAttribute('data-orbit-rotating')) return;
                  activeIndexRef.current = index;
                  setSelectedId(sector.id);
                }}
              >
                <img
                  src={sector.icon}
                  alt=""
                  className="sram-sector-icon"
                  aria-hidden="true"
                />
                <span className="sram-sector-label">{sector.label}</span>
              </button>
            );
          })}

        </div>

        {/* Selected Vertical Detail */}
        <div
          key={activeSector.id}
          className="sram-sector-detail sram-animate-swap"
          onPointerEnter={(event) => {
            if (event.pointerType === 'mouse') setIsContentHovered(true);
          }}
          onPointerLeave={() => setIsContentHovered(false)}
          onPointerDown={() => setIsContentTouched(true)}
          onPointerUp={() => setIsContentTouched(false)}
          onPointerCancel={() => setIsContentTouched(false)}
          onFocusCapture={(event) => setIsContentFocused(event.target.matches(':focus-visible'))}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setIsContentFocused(false);
            }
          }}
        >
          <h3 className="sram-sector-title">{activeSector.label}</h3>
          <p className="sram-sector-desc">{activeSector.description}</p>
          <p className="sram-sector-companies">{activeSector.companies}</p>
          <a
            href="#contact"
            className="sram-sector-readmore sram-touch-target"
            onClick={(e) => {
              e.preventDefault();
              const el = document.querySelector('#contact');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            <span>Read more</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
