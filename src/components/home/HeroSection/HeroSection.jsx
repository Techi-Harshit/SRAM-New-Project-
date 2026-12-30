import { useState, useEffect } from 'react';
import './HeroSection.css';

const HERO_SLIDES = [
  {
    eyebrow: 'SRAM INDIA GROUP OF COMPANIES',
    image: '/images/home/hero-bg.png',
    titleLine1: ' SRAM India Group:',
    titleLine2: ' Make in India manufacturing across diverse industries ',
    subtitle:
      'SRAM India Group is a diversified Indian group in lightweight steel, lead, electric mobility, clean energy and Ayurveda, based in Kala Amb, Himachal Pradesh.',
    cta: ' Explore our businesses ',
  },
  {
    eyebrow: 'Lightweight steel construction ',
    image: '/images/home/hero-02.webp',
    titleLine1: 'Light gauge steel construction,',
    titleLine2: 'built with factory-made components ',
    subtitle:
      'SRAM India Developers builds in India with light gauge steel framing (LGSF) and pre-engineered buildings, on an EPC model from design to completion.',
    cta: ' Explore construction services ',
  },
  {
    eyebrow: 'Lead manufacturing in India ',
    image: '/images/home/hero-03.webp',
    titleLine1: ' 99.99% pure lead ingots from Kala Amb,',
    titleLine2: 'Himachal Pradesh ',
    subtitle:
      'Vipul Enterprises manufactures lead ingots with 99.99% purity at its factory in Kala Amb, and SRAM India Logam handles marketing and quality control.',
    cta: 'Explore lead manufacturing ',
  },
  {
    eyebrow: ' Electric mobility and clean energy ',
    image: '/images/home/hero-04.webp',
    titleLine1: ' Electric buses, scooters and rickshaws',
    titleLine2: 'plus biogas and CBG ',
    subtitle:
      'SRAM India EV is set up to make electric buses, scooters and rickshaws, and Swatex Excel works on biogas and CBG.  ',
    cta: 'Explore mobility and energy ',
  },
  {
    eyebrow: ' Innovation and disaster relief ',
    image: '/images/home/hero-05.webp',
    titleLine1: 'Disaster relief equipment and vehicles,',
    titleLine2: ' made in India ',
    subtitle:
      ' Sram India Innovations develops disaster relief equipment and vehicles, along with field gear such as cold-weather uniforms and extendable tents.',
    cta: ' Explore innovation products ',
  },
  {
    eyebrow: 'Trading and consulting ',
    image: '/images/home/hero-06.webp',
    titleLine1: 'Safe,',
    titleLine2: ' pure and reliable commodities for local and global markets ',
    subtitle:
      ' SRAM India Commodity Private Limited delivers safe, pure and reliable products, supporting local producers and international markets.  ',
    cta: 'Explore trading',
  },
  {
    eyebrow: 'Wellness and eco-resort ',
    image: '/images/home/hero-07.webp',
    titleLine1: 'Ayurvedic wellness ',
    titleLine2: 'and an eco-resort on the banks of the Ganga ',
    subtitle:
      'Ayush Swasthya Kendra offers Ayurvedic wellness with spa, yoga and meditation, and Sneh Basera is an eco-resort in Haridwar on the Ganga.  ',
    cta: ' Explore wellness and stays ',
  },
];

export default function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const current = HERO_SLIDES[activeSlide];
  const slideNumber = String(activeSlide + 1).padStart(2, '0');
  const totalSlides = String(HERO_SLIDES.length).padStart(2, '0');

  const handleExplore = (e) => {
    e.preventDefault();
    const el = document.querySelector('#businesses');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="sram-hero" aria-label="Hero">
      <img
        key={`bg-${activeSlide}`}
        src={current.image}
        alt="SRAM India Group enterprise"
        className={activeSlide === 0 ? 'sram-hero-bg' : 'sram-hero-bg sram-hero-bg--wide'}
      />
      <div className="sram-hero-gradient" aria-hidden="true" />
      <div className="sram-hero-bottom-fade" aria-hidden="true" />

      <div className="sram-hero-inner">
        <div key={`copy-${activeSlide}`} className="sram-hero-copy sram-animate-swap">
          <p className="sram-hero-eyebrow">{current.eyebrow}</p>
          <h1 className="sram-hero-title">
            <span>{current.titleLine1}</span>
            <span>{current.titleLine2}</span>
          </h1>
          <p className="sram-hero-subtitle">{current.subtitle}</p>
          <a href="#businesses" className="sram-hero-cta" onClick={handleExplore}>
            <span>{current.cta}</span>
            <span className="sram-hero-cta-arrow" aria-hidden="true">→</span>
          </a>
        </div>

        <div className="sram-hero-footer">
          <div className="sram-hero-sequence" role="tablist" aria-label="Hero slides">
            <span className="sram-hero-counter">
              {slideNumber} / {totalSlides}
            </span>
            <div className="sram-hero-bars">
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.eyebrow}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeSlide}
                  aria-label={`Slide ${idx + 1}: ${slide.eyebrow}`}
                  className={`sram-hero-bar ${idx === activeSlide ? 'is-active' : ''}`}
                  onClick={() => setActiveSlide(idx)}
                >
                  <span className="sram-hero-bar-track" aria-hidden="true">
                    {idx === activeSlide && (
                      <span key={`fill-${activeSlide}`} className="sram-hero-bar-fill" />
                    )}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <p className="sram-hero-motto">ONE GROUP. &nbsp;MANY POSSIBILITIES.</p>
        </div>
      </div>
    </section>
  );
}
