import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, X } from 'lucide-react';
import { useRevealOnScroll } from '../../../hooks/useScroll';
import './CompaniesChapters.css';

const CHAPTERS = [
  {
    id: 'build',
    word: 'Build.',
    image: '/images/home/build-1.png',
    statement: ' Foundations that build India\s cities and industries .',
    mobileStatement: "Foundations that build India's cities and industries.",
    narrative:
      ' Build covers the physical base of India\s growth: structures, factories and industrial metals, designed and made in India.',
    mobileNarrative:
      "Build covers the physical base of India's growth: structures, factories and industrial metals, designed and made in India.",
    enterprises: [
      {
        name: 'SRAM India Developers',
        sector: 'Construction & Engineering',
        accent: 'orange',
        overview:
          'Builds industrial, commercial, residential and institutional buildings across India with light gauge steel framing and pre-engineered buildings, on an EPC model.',
      },
      {
        name: 'Vipul Enterprises',
        sector: 'Lead Manufacturing',
        accent: 'green',
        overview:
          'Sourcing, processing, and supplying essential industrial metals and mineral resources for manufacturing supply chains.',
      },
      {
        name: 'SRAM India Logam',
        sector: 'Metals & Lead',
        accent: 'green',
        overview:
          'Marketing and quality control partner to Vipul Enterprises. ',
      },
    ],
  },
  {
    id: 'enable',
    word: 'Enable.',
    image: '/images/home/advance-2.png',
    statement: ' Electric mobility, clean energy and trade in practice ',
    narrative:
      ' Enable covers the systems that move people, energy and goods across India, from electric mobility and LNG to field technology and commodity trade. ',
    enterprises: [
      {
        name: 'SRAM India Csepel EV',
        sector: 'Clean Energy & Mobility',
        accent: 'navy',
        overview:
          'Set up to manufacture and assemble electric buses, scooters and rickshaws in India. Electric buses run under 15-year lease agreements with State Transport Corporations. ',
      },
      {
        name: 'Elpro Automotive Vehicles',
        sector: 'Clean Energy & LNG',
        accent: 'navy',
        overview:
          'Plans LNG regasification projects across India, starting with a site identified in Kala Amb, Himachal Pradesh. ',
      },
      {
        name: 'SRAM India Innovations',
        sector: 'Technology & Innovation',
        accent: 'orange',
        overview:
          'Develops disaster relief equipment and vehicles, along with field products built for demanding conditions. ',
      },
      {
        name: 'SRAM India Commodity',
        sector: 'Trading & Consulting',
        accent: 'green',
        overview:
          'Trades safe, pure and reliable commodities for local and international markets. ',
      },
      {
        name: 'Swatex Excel',
        sector: 'Biogas & Bio-fertilisers',
        accent: 'green',
        overview:
          'Works on biogas, compressed biogas (CBG) and bio-fertilisers, turning waste into energy and farm inputs across India. ',
      },
    ],
  },
  {
    id: 'nurture',
    word: 'Nurture.',
    image: '/images/home/nurture-3.png',
    statement: ' Ayurvedic wellness, rooted in tradition ',
    narrative:
      'Nurture brings together Ayurveda, wellness and the natural resources behind them, rooted in tradition across India. ',
    enterprises: [
      {
        name: 'SRAM India Ayush',
        sector: 'Health & Wellnes',
        mobileSector: 'Health & Wellness',
        accent: 'navy',
        overview:
          'Combines Ayurvedic knowledge with modern approaches, and runs Ayush Swasthya Kendra, a wellness and lifestyle centre. ',
      },
      {
        name: 'Smart Anti-Toxic Nutrient Tech.',
        sector: 'Health & Agri-Sciences',
        accent: 'navy',
        overview:
          'Developing clean, science-backed agricultural nutrition solutions for healthier crops and sustainable farming.',
      },
      {
        name: 'Snowhill Resorts',
        sector: 'Hospitality',
        accent: 'orange',
        overview:
          'Curating serene destination resorts and hospitality experiences rooted in nature and regional culture.',
      },
    ],
  },
  {
    id: 'uplift',
    word: 'Uplift.',
    image: '/images/home/hero-bg.png',
    statement: 'Eco-friendly hospitality, rooted in purpose ',
    narrative:
      ' Uplift shows how SRAM India Group extends its purpose beyond business, through hospitality that supports rejuvenation.',
    enterprises: [
      {
        name: 'Sneh Basera ',
        sector: 'Social Welfare',
        accent: 'green',
        overview:
          'An eco-friendly resort on the banks of the Ganga in Haridwar, Uttarakhand, offering Ayurveda-based rejuvenation. ',
      },
    ],
  },
];

function ResponsiveCopy({ text, mobileText }) {
  if (!mobileText) return text;

  return (
    <>
      <span className="sram-comp-wide-copy">{text}</span>
      <span className="sram-comp-mobile-copy" hidden>{mobileText}</span>
    </>
  );
}

function ChapterContent({ chapter, number, isReversed, onSelectEnterprise }) {
  return (
    <div className="sram-comp-chapter-inner">
      <div className={`sram-comp-chapter-grid ${isReversed ? 'is-reversed' : ''}`}>
        <div className="sram-comp-chapter-left" data-chapter-motion>
          <span className="sram-comp-chapter-num" data-chapter-motion>0{number} / CHAPTER</span>
          <h3 className="sram-comp-statement" data-chapter-motion>
            <ResponsiveCopy text={chapter.statement} mobileText={chapter.mobileStatement} />
          </h3>
          <p className="sram-comp-narrative" data-chapter-motion>
            <ResponsiveCopy text={chapter.narrative} mobileText={chapter.mobileNarrative} />
          </p>
        </div>

        <div className="sram-comp-chapter-right" data-chapter-motion>
          <p className="sram-comp-attr">ENTERPRISES IN THIS CHAPTER</p>
          <ul className="sram-comp-list">
            {chapter.enterprises.map((enterprise, index) => (
              <li key={enterprise.name} style={{ '--row-index': index }} data-chapter-motion>
                <button
                  type="button"
                  className="sram-comp-ent-btn"
                  onClick={() => onSelectEnterprise(enterprise)}
                >
                  <span className={`sram-comp-dot accent-${enterprise.accent}`} />
                  <span className="sram-comp-ent-name">{enterprise.name}</span>
                  <span className="sram-comp-ent-sector">
                    <ResponsiveCopy text={enterprise.sector} mobileText={enterprise.mobileSector} />
                  </span>
                  <ArrowUpRight size={15} className="sram-comp-ent-arrow" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function CompaniesChapters() {
  const [activeChapter, setActiveChapter] = useState('build');
  const [selectedEnterprise, setSelectedEnterprise] = useState(null);
  const [heroRef, heroVisible] = useRevealOnScroll(0.05);
  const chapterRefs = useRef({});

  // Automatically expand the chapter currently in the middle of the viewport on scroll
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const mobile = window.matchMedia('(max-width: 767px)');
    const sections = Object.values(chapterRefs.current).filter(Boolean);
    let frame = null;
    let scrollChapter;

    const updateMobileChapter = () => {
      frame = null;
      const activationLine = window.innerHeight * 0.45;
      let nextChapter = 'build';
      for (const section of sections) {
        if (section.getBoundingClientRect().top > activationLine) break;
        nextChapter = section.dataset.chapterId;
      }
      if (nextChapter !== scrollChapter) {
        scrollChapter = nextChapter;
        setActiveChapter(nextChapter);
      }
    };

    const scheduleMobileUpdate = () => {
      if (mobile.matches && frame === null) {
        frame = window.requestAnimationFrame(updateMobileChapter);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (mobile.matches) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('data-chapter-id');
            if (id) setActiveChapter(id);
          }
        });
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: 0.05,
      }
    );

    sections.forEach((section) => observer.observe(section));
    window.addEventListener('scroll', scheduleMobileUpdate, { passive: true });
    mobile.addEventListener('change', scheduleMobileUpdate);
    scheduleMobileUpdate();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', scheduleMobileUpdate);
      mobile.removeEventListener('change', scheduleMobileUpdate);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const headerHeight = document.querySelector('.sram-header')?.offsetHeight ?? 0;
    const threshold = 0.25;
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting, intersectionRatio } of entries) {
        if (!isIntersecting) {
          // Let the reveal replay on re-entry from either scroll direction.
          delete target.dataset.reveal;
          continue;
        }

        if (intersectionRatio < threshold || target.dataset.reveal) continue;
        if (target.matches(':focus-within')) {
          target.dataset.reveal = 'complete';
          continue;
        }

        // Resolve start styles for each column, text element, and row.
        // Content is visible by default if the observer never fires.
        target.dataset.reveal = 'start';
        try {
          for (const element of target.querySelectorAll('[data-chapter-motion]')) {
            window.getComputedStyle(element).getPropertyValue('opacity');
          }
        } finally {
          target.dataset.reveal = 'complete';
        }
      }
    }, { rootMargin: `-${headerHeight}px 0px -48px 0px`, threshold });

    const observeOnScroll = () => {
      for (const section of Object.values(chapterRefs.current)) {
        const grid = section?.querySelector('.sram-comp-chapter-grid');
        if (grid) observer.observe(grid);
      }
    };

    window.addEventListener('scroll', observeOnScroll, { once: true, passive: true });

    return () => {
      window.removeEventListener('scroll', observeOnScroll);
      observer.disconnect();
    };
  }, []);

  const setChapterRef = (id) => (el) => {
    chapterRefs.current[id] = el;
  };

  return (
    <div className="sram-comp-page">
      {/* Hero / Architectural Aperture */}
      <section
        ref={heroRef}
        className={`sram-comp-hero sram-reveal ${heroVisible ? 'is-visible' : ''} ${activeChapter === 'build' ? 'is-expanded' : ''}`}
        data-chapter-id="build"
      >
        <img
          src="/images/home/build-1.png"
          alt="SRAM India Group enterprises"
          className="sram-comp-hero-bg"
        />
        <div className="sram-comp-hero-shade" aria-hidden="true" />

        <div className="sram-comp-hero-inner">
          <div
            style={{ '--stagger': 0 }}
            className="sram-comp-hero-copy sram-stagger-left"
          >
            <h1 className="sram-comp-hero-title">
              <span>SRAM India Group companies:</span>
              <span> independent enterprises,</span>
            </h1>
            <p className="sram-comp-hero-bridge">
               Independent companies in construction, lead, clean energy, electric mobility and wellness, working together under Make in India. 
            </p>
          </div>

          <h2
            style={{ '--stagger': 1 }}
            className="sram-comp-hero-word sram-stagger-right"
          >
           one shared purpose
          </h2>
        </div>
      </section>

      {/* Chapter 1 Details (Build.) */}
      <section
        ref={setChapterRef('build')}
        data-chapter-id="build"
        className="sram-comp-chapter is-first"
      >
        <ChapterContent
          chapter={CHAPTERS[0]}
          number={1}
          onSelectEnterprise={setSelectedEnterprise}
        />
      </section>

      {/* Chapters 2, 3, 4 (Scroll-Driven Expanding Chapters with Left/Right Alternation) */}
      {CHAPTERS.slice(1).map((chapter, idx) => {
        const isExpanded = activeChapter === chapter.id;
        const isReversed = idx % 2 === 0; // Alternate Left/Right for Enable & Uplift
        return (
          <section
            key={chapter.id}
            ref={setChapterRef(chapter.id)}
            data-chapter-id={chapter.id}
            className="sram-comp-chapter"
          >
            <button
              type="button"
              className={`sram-comp-banner ${isExpanded ? 'is-expanded' : ''}`}
              onClick={() =>
                setActiveChapter((prev) =>
                  prev === chapter.id ? null : chapter.id
                )
              }
              aria-expanded={isExpanded}
            >
              <img
                src={chapter.image}
                alt={chapter.word}
                className="sram-comp-banner-img"
              />
              <div className="sram-comp-banner-shade" aria-hidden="true" />
              <div className="sram-comp-banner-inner">
                <h2 className="sram-comp-banner-word">{chapter.word}</h2>
                <span className="sram-comp-banner-hint">
                  {isExpanded ? 'Active chapter' : 'View chapter'}
                </span>
              </div>
            </button>

            <ChapterContent
              chapter={chapter}
              number={idx + 2}
              isReversed={isReversed}
              onSelectEnterprise={setSelectedEnterprise}
            />
          </section>
        );
      })}

      {/* Company Detail Modal */}
      {selectedEnterprise && (
        <div
          className="sram-comp-modal-backdrop"
          onClick={() => setSelectedEnterprise(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedEnterprise.name}
        >
          <div
            className="sram-comp-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="sram-comp-modal-close"
              onClick={() => setSelectedEnterprise(null)}
              aria-label="Close company details"
            >
              <X size={20} />
            </button>
            <span
              className={`sram-comp-modal-pill accent-${selectedEnterprise.accent}`}
            >
              <ResponsiveCopy text={selectedEnterprise.sector} mobileText={selectedEnterprise.mobileSector} />
            </span>
            <h3 className="sram-comp-modal-title">
              {selectedEnterprise.name}
            </h3>
            <p className="sram-comp-modal-desc">
              {selectedEnterprise.overview}
            </p>
            <Link
              to="/"
              className="sram-comp-modal-link"
              onClick={() => setSelectedEnterprise(null)}
            >
              <span>Back to group overview</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
