import { useState, useMemo, useEffect } from 'react';
import { useViewportReveal } from '../../../hooks/useViewportReveal';
import { Search, ChevronUp, X, Share2, Check } from 'lucide-react';
import './NewsDispatch.css';

const CATEGORIES = [
  'All stories',
  'Announcements',
  'Media coverage',
  'Events',
];

const DISPATCHES = [
  {
    id: '01',
    category: 'Announcements',
    meta: 'ANNOUNCEMENTS  /  LATEST UPDATE',
    headline: 'Developments across our enterprises',
    image: '/images/news/enterprise-updates.webp',
    contextLabel: 'THE SUMMARY',
    context: 'Explore corporate announcements and business updates.',
    whyItMatters:
      "Follow the group's business direction through verified updates as they are published.",
    fullBody:
      'SRAM India Group continues to expand its operational footprint across eight industries—from construction and rare earth metals to electric mobility, agri-sciences, and hospitality. By pairing independent vertical leadership with unified group stewardship, the group delivers enduring value for partners and communities.',
    date: 'March 2026',
    source: 'SRAM India Group Corporate Desk',
  },
  {
    id: '02',
    category: 'Media coverage',
    meta: 'MEDIA COVERAGE  /  IN THE PRESS',
    headline: 'SRAM India in the public conversation',
    image: '/images/news/mobility-coverage.webp',
    contextLabel: 'THE SUMMARY',
    context:
      'Coverage across clean mobility, electric vehicles, and industrial innovation.',
    whyItMatters:
      'Highlighting how SRAM India EV Limited and Elpro Automotive Vehicles advance sustainable transport.',
    fullBody:
      'Industry publications and regional media continue to spotlight SRAM India Group’s investments in electric mobility platforms, battery efficiency, and clean industrial supply chains.',
    date: 'February 2026',
    source: 'Industry & Media Desk',
  },
  {
    id: '03',
    category: 'Events',
    meta: 'EVENTS  /  GROUP LIFE',
    headline: 'Moments that bring us together',
    image: '/images/news/community-events.webp',
    contextLabel: 'THE SUMMARY',
    context:
      'Community outreach, leadership summits, and initiatives across OM Charitable Trust.',
    whyItMatters:
      'Shared milestones that reflect our commitment to people, culture, and social responsibility.',
    fullBody:
      'From annual group gatherings to community education and healthcare drives led by OM Charitable Trust, these moments bring teams and communities together across regions.',
    date: 'January 2026',
    source: 'Group Communications',
  },
  {
    id: '04',
    category: 'Announcements',
    meta: 'ANNOUNCEMENTS  /  TECHNOLOGY',
    headline: 'Connected digital operations across twelve companies',
    image: '/images/news/digital-operations.webp',
    contextLabel: 'THE SUMMARY',
    context:
      'SRAM India Innovations strengthens unified analytics and engineering workflows.',
    whyItMatters:
      'Real-time operational visibility improves quality, supply chain resilience, and responsiveness.',
    fullBody:
      'SRAM India Innovations acts as the technology backbone across all twelve group companies, integrating modern digital platforms and precision diagnostics.',
    date: 'December 2025',
    source: 'SRAM India Innovations',
  },
];

function DispatchImage({ dispatch, compact, enabled, onOpen }) {
  const [loaded, setLoaded] = useState(false);
  const imageScope = useViewportReveal({ enabled: enabled && loaded });

  return (
    <button
      ref={imageScope}
      type="button"
      className={`sram-dispatch-lens${compact ? ' is-compact' : ''}`}
      aria-label={`Read full dispatch: ${dispatch.headline}`}
      onClick={onOpen}
      data-viewport-reveal-scope
    >
      <span className="sram-dispatch-photo" data-viewport-reveal="item">
        <img src={dispatch.image} alt="" onLoad={() => setLoaded(true)} />
      </span>
    </button>
  );
}

export default function NewsDispatch({ introComplete }) {
  const [activeCategory, setActiveCategory] = useState('All stories');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedIds, setExpandedIds] = useState([]);
  const [modalDispatch, setModalDispatch] = useState(null);
  const [copiedId, setCopiedId] = useState(null);
  const filteredDispatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return DISPATCHES.filter((item) => {
      const matchesCat =
        activeCategory === 'All stories' || item.category === activeCategory;
      const matchesQuery =
        !q ||
        item.headline.toLowerCase().includes(q) ||
        item.meta.toLowerCase().includes(q) ||
        item.context.toLowerCase().includes(q) ||
        item.source.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  const contentKey = `${activeCategory}:${filteredDispatches.map(({ id }) => id).join(',')}:${expandedIds.join(',')}`;
  const dispatchRef = useViewportReveal({ contentKey, enabled: introComplete });

  useEffect(() => {
    if (!modalDispatch) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setModalDispatch(null);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [modalDispatch]);

  const leadDispatch = filteredDispatches[0] || null;
  const secondaryDispatches = filteredDispatches.slice(1);

  const toggleExpand = (id) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCopyLink = (item) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <div ref={dispatchRef} className="sram-dispatch-page" data-viewport-reveal-scope>
      <div className="sram-dispatch-inner">
        {/* Masthead */}
        <header className="sram-dispatch-masthead" data-viewport-reveal="group">
          <h1 className="sram-dispatch-title" data-viewport-reveal-part>The Dispatch.</h1>
          <p className="sram-dispatch-intro" data-viewport-reveal-part>
            News, perspectives and developments from SRAM India Group.
          </p>
        </header>

        {/* Dark Navy Category Bar (matches Figma 240:9756) */}
        <div
          className="sram-dispatch-nav"
          role="tablist"
          aria-label="News categories"
        >
          {CATEGORIES.map((cat, idx) => {
            const isActive = activeCategory === cat;
            return (
              <div key={cat} className="sram-dispatch-cat-wrap">
                <button
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`sram-dispatch-cat ${isActive ? 'is-active' : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
                {idx < CATEGORIES.length - 1 && (
                  <span className="sram-dispatch-cat-sep" aria-hidden="true">
                    |
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {/* Stream Label */}
        <p key={activeCategory} className="sram-dispatch-stream-label" data-viewport-reveal="item">
          THE DISPATCH / {activeCategory.toUpperCase()} ({String(filteredDispatches.length).padStart(2, '0')})
        </p>

        {/* Editorial Bordered Dispatches Container */}
        {filteredDispatches.length > 0 ? (
          <div className="sram-dispatch-board">
            {/* Lead Dispatch */}
            {leadDispatch && (
              <article key={`${activeCategory}:${leadDispatch.id}`} className="sram-dispatch-lead">
                <div className="sram-dispatch-lead-body">
                  <div data-viewport-reveal="group">
                    <p className="sram-dispatch-meta" data-viewport-reveal-part>{leadDispatch.meta}</p>
                    <h2 className="sram-dispatch-headline" data-viewport-reveal-part>
                      {leadDispatch.headline}
                    </h2>
                  </div>

                  <DispatchImage
                    dispatch={leadDispatch}
                    enabled={introComplete}
                    onOpen={() => setModalDispatch(leadDispatch)}
                  />

                  <div data-viewport-reveal="group">
                    <p className="sram-dispatch-context-label" data-viewport-reveal-part>
                      {leadDispatch.contextLabel}
                    </p>
                    <p className="sram-dispatch-context" data-viewport-reveal-part>
                      {leadDispatch.context}
                    </p>
                    <p className="sram-dispatch-why" data-viewport-reveal-part>
                      {leadDispatch.whyItMatters}
                    </p>
                  </div>

                  <button
                    type="button"
                    className="sram-dispatch-read-btn"
                    onClick={() => setModalDispatch(leadDispatch)}
                  >
                    <span>Read full dispatch</span>
                    <span aria-hidden="true">↗</span>
                  </button>
                </div>
              </article>
            )}

            {/* Secondary Dispatches */}
            {secondaryDispatches.map((item) => {
              const isExpanded = expandedIds.includes(item.id);
              return (
                <article key={item.id} className="sram-dispatch-row">
                  <div className="sram-dispatch-row-body">
                    <div data-viewport-reveal="group">
                      <p className="sram-dispatch-meta" data-viewport-reveal-part>{item.meta}</p>
                      <h2 className="sram-dispatch-headline" data-viewport-reveal-part>{item.headline}</h2>
                    </div>

                    {isExpanded && (
                      <div className="sram-dispatch-expanded">
                        <DispatchImage
                          dispatch={item}
                          compact
                          enabled={introComplete}
                          onOpen={() => setModalDispatch(item)}
                        />
                        <div data-viewport-reveal="group">
                          <p className="sram-dispatch-context-label" data-viewport-reveal-part>
                            {item.contextLabel}
                          </p>
                          <p className="sram-dispatch-context" data-viewport-reveal-part>{item.context}</p>
                          <p className="sram-dispatch-why" data-viewport-reveal-part>{item.whyItMatters}</p>
                        </div>
                      </div>
                    )}

                    <div className="sram-dispatch-row-actions">
                      <button
                        type="button"
                        className="sram-dispatch-expand-btn"
                        onClick={() => toggleExpand(item.id)}
                        aria-expanded={isExpanded}
                      >
                        <span>{isExpanded ? 'Close briefing' : 'Open briefing'}</span>
                        {isExpanded ? (
                          <ChevronUp size={15} />
                        ) : (
                          <span aria-hidden="true">↗</span>
                        )}
                      </button>

                      {isExpanded && (
                        <button
                          type="button"
                          className="sram-dispatch-read-btn"
                          onClick={() => setModalDispatch(item)}
                        >
                          <span>Read full dispatch</span>
                          <span aria-hidden="true">↗</span>
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="sram-dispatch-empty" data-viewport-reveal="item">
            <p>No dispatches match “{searchQuery}”.</p>
          </div>
        )}

        {/* Find a story / Archive Search */}
        <section className="sram-dispatch-archive" aria-label="Find a story">
          <h2 className="sram-dispatch-archive-title" data-viewport-reveal="item">Find a story.</h2>
          <div className="sram-dispatch-search-box">
            <Search size={17} className="sram-dispatch-search-icon" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search headlines, topics, dates or companies"
              className="sram-dispatch-search-input"
            />
            {searchQuery && (
              <button
                type="button"
                className="sram-dispatch-search-clear"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            )}
          </div>
          <p className="sram-dispatch-archive-note" data-viewport-reveal="item">
            Verified entries, publication dates and media sources appear here · Showing{' '}
            {filteredDispatches.length} of {DISPATCHES.length} dispatches.
          </p>
        </section>
      </div>

      {/* Full Dispatch Reader Modal */}
      {modalDispatch && (
        <div
          className="sram-dispatch-modal-backdrop"
          onClick={() => setModalDispatch(null)}
          role="dialog"
          aria-modal="true"
          aria-label={modalDispatch.headline}
        >
          <div
            className="sram-dispatch-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="sram-dispatch-modal-close"
              onClick={() => setModalDispatch(null)}
              aria-label="Close dispatch"
            >
              <X size={20} />
            </button>
            <div className="sram-dispatch-modal-media">
              <img src={modalDispatch.image} alt={modalDispatch.headline} />
            </div>
            <div className="sram-dispatch-modal-content">
              <p className="sram-dispatch-meta">{modalDispatch.meta}</p>
              <h3 className="sram-dispatch-modal-title">
                {modalDispatch.headline}
              </h3>
              <p className="sram-dispatch-modal-byline">
                {modalDispatch.date} &nbsp;·&nbsp; {modalDispatch.source}
              </p>
              <p className="sram-dispatch-context">{modalDispatch.context}</p>
              <p className="sram-dispatch-modal-full">
                {modalDispatch.fullBody}
              </p>
              <p className="sram-dispatch-why">{modalDispatch.whyItMatters}</p>

              <div className="sram-dispatch-modal-footer">
                <button
                  type="button"
                  className="sram-dispatch-share-btn"
                  onClick={() => handleCopyLink(modalDispatch)}
                >
                  {copiedId === modalDispatch.id ? (
                    <>
                      <Check size={15} />
                      <span>Link copied</span>
                    </>
                  ) : (
                    <>
                      <Share2 size={15} />
                      <span>Share dispatch</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
