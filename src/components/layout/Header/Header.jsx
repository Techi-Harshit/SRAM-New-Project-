import { useState, useEffect, useLayoutEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  ArrowRight,
  Menu,
  X,
  Info,
  Factory,
  Building2,
  Leaf,
  Newspaper,
  BriefcaseBusiness,
  Users,
  Mail,
} from 'lucide-react';
import {
  UTILITY_LINKS,
  MAIN_NAV_ITEMS,
  ABOUT_LINKS,
  INDUSTRIES_MENU,
  COMPANIES_MENU,
} from '../../../data/navigation';
import './Header.css';

export default function Header() {
  const [activeMenu, setActiveMenu] = useState(null);
  const [activeIndustry, setActiveIndustry] = useState('construction');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState('industries');
  const headerRef = useRef(null);
  const mobileTriggerRef = useRef(null);
  const mobileCloseRef = useRef(null);
  const mobileDrawerRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.pathname !== '/industries') return;
    const industryId = new URLSearchParams(location.search).get('industry');
    if (industryId && INDUSTRIES_MENU.some((ind) => ind.id === industryId)) {
      setActiveIndustry(industryId);
    }
  }, [location.pathname, location.search]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setActiveMenu(null);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        setActiveMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  useLayoutEffect(() => {
    if (!mobileOpen) return undefined;

    const root = document.documentElement;
    const body = document.body;
    const page = headerRef.current?.closest('.sram-layout');
    const previousRootOverflow = root.style.overflow;
    const previousBodyOverflow = body.style.overflow;
    const previousInert = page?.inert;
    const mobileViewport = window.matchMedia('(max-width: 1024px)');

    root.style.overflow = 'hidden';
    // Keep the viewport as the sticky header's scroll container.
    body.style.overflow = 'clip';
    if (page) page.inert = true;
    if (mobileDrawerRef.current) mobileDrawerRef.current.scrollTop = 0;
    const focusFrame = window.requestAnimationFrame(() => {
      mobileCloseRef.current?.focus({ preventScroll: true });
    });

    const closeOnDesktop = (event) => {
      if (!event.matches) setMobileOpen(false);
    };

    const handleDrawerKeyDown = (event) => {
      if (event.key === 'Tab') {
        const focusable = mobileDrawerRef.current?.querySelectorAll(
          'button:not([disabled]), a[href]'
        );
        if (!focusable?.length) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleDrawerKeyDown);
    mobileViewport.addEventListener('change', closeOnDesktop);

    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.removeEventListener('keydown', handleDrawerKeyDown);
      mobileViewport.removeEventListener('change', closeOnDesktop);
      root.style.overflow = previousRootOverflow;
      body.style.overflow = previousBodyOverflow;
      if (page) page.inert = previousInert;
      if (mobileViewport.matches) mobileTriggerRef.current?.focus({ preventScroll: true });
    };
  }, [mobileOpen]);

  const handleNavToggle = (item) => {
    if (!item.hasDropdown) {
      setActiveMenu(null);
      return;
    }
    setActiveMenu((prev) => (prev === item.id ? null : item.id));
  };

  const handleIndustrySelect = (industryId) => {
    setActiveMenu(null);
    setMobileOpen(false);
    setActiveIndustry(industryId);
    navigate(`/industries?industry=${encodeURIComponent(industryId)}`, {
      state: { scrollToBanner: Date.now() },
    });
  };

  const handleAnchorClick = (href) => {
    setActiveMenu(null);
    setMobileOpen(false);
    if (href?.startsWith('/#')) {
      navigate(href);
      return;
    }
    if (href === '#news-media') {
      navigate('/news');
      return;
    }
    if (href === '#direction') {
      navigate('/sustainability');
      return;
    }
    if (href === '#businesses') {
      navigate('/companies');
      return;
    }
    if (href === '#industries') {
      navigate('/industries');
      return;
    }
    if (href === '#philosophy') {
      navigate('/about');
      return;
    }
    if (href === '#careers') {
      navigate('/careers');
      return;
    }
    if (href === '#contact') {
      navigate('/contact');
      return;
    }
    if (href === '#investors') {
      navigate('/investors');
      return;
    }
    if (href && href.startsWith('#')) {
      if (location.pathname !== '/') {
        navigate('/');
        setTimeout(() => {
          const target = document.querySelector(href);
          if (target) target.scrollIntoView({ behavior: 'smooth' });
        }, 80);
        return;
      }
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const allCompanies = COMPANIES_MENU.flat();
  const isActivePage = (href) => {
    if (href === '#philosophy' && location.pathname === '/') {
      return ABOUT_LINKS.some((item) => item.href === `/${location.hash}`);
    }
    const activePaths = {
      '#philosophy': '/about',
      '#industries': '/industries',
      '#businesses': '/companies',
      '#direction': '/sustainability',
      '#news-media': '/news',
      '#investors': '/investors',
      '#careers': '/careers',
      '#contact': '/contact',
    };
    return activePaths[href] === location.pathname;
  };

  return (
    <header
      className="sram-header"
      ref={headerRef}
      onMouseLeave={() => setActiveMenu(null)}
    >
      {/* Top 3-color Brand Stripe */}
      <div className="sram-brand-stripe" aria-hidden="true">
        <span className="stripe-orange" />
        <span className="stripe-green" />
        <span className="stripe-navy" />
      </div>

      {/* Utility Bar (Desktop) */}
      <div className="sram-utility-bar">
        <div className="sram-utility-inner">
          <div className="sram-tagline">
            <span className="sram-tagline-dot" aria-hidden="true" />
            <span className="sram-tagline-text">
              ARISE AWAKE &amp; STOP NOT TILL THE GOAL IS REACHED
            </span>
          </div>

          <div className="sram-utility-links">
            {UTILITY_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="sram-utility-link"
                onClick={(e) => {
                  e.preventDefault();
                  handleAnchorClick(link.href);
                }}
              >
                {link.label}
              </a>
            ))}

          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="sram-main-header">
        <div className="sram-main-header-inner">
          <a
            href="#top"
            className="sram-logo"
            onClick={(e) => {
              e.preventDefault();
              setActiveMenu(null);
              setMobileOpen(false);
              if (location.pathname !== '/') {
                navigate('/');
              } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
          >
            <img
              src="/logo.jpeg"
              alt="SRAM India Group"
              className="sram-logo-img"
            />
            <div className="sram-wordmark">
              <span className="sram-wordmark-title">SRAM INDIA</span>
              <span className="sram-wordmark-sub">GROUP OF COMPANIES</span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="sram-nav" aria-label="Main navigation">
            {MAIN_NAV_ITEMS.map((item) => {
              const isOpen = activeMenu === item.id;
              return (
                <div
                  key={item.id}
                  className={`sram-nav-item ${isOpen ? 'is-active' : ''}`}
                  onMouseEnter={() => {
                    if (item.hasDropdown) setActiveMenu(item.id);
                    else setActiveMenu(null);
                  }}
                >
                  {item.hasDropdown ? (
                    <button
                      type="button"
                      className="sram-nav-trigger"
                      aria-expanded={isOpen}
                      onClick={() => handleNavToggle(item)}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        size={16}
                        className={`sram-nav-chevron ${isOpen ? 'is-rotated' : ''}`}
                      />
                    </button>
                  ) : (
                    <a
                      href={item.href}
                      className="sram-nav-trigger"
                      onClick={(e) => {
                        e.preventDefault();
                        handleAnchorClick(item.href);
                      }}
                    >
                      <span>{item.label}</span>
                    </a>
                  )}
                  <span className="sram-nav-bar" aria-hidden="true" />
                </div>
              );
            })}
          </nav>

          {/* Desktop actions and compact menu trigger */}
          <div className="sram-header-actions">
            <a
              href="#contact"
              className="sram-contact-pill"
              onClick={(e) => {
                e.preventDefault();
                handleAnchorClick('#contact');
              }}
            >
              <span>Contact Us</span>
              <ArrowRight size={16} strokeWidth={2} />
            </a>

            <button
              type="button"
              className="sram-icon-btn-mobile"
              ref={mobileTriggerRef}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              onClick={() => {
                setMobileOpen((prev) => !prev);
              }}
            >
              {mobileOpen ? <X size={22} strokeWidth={1.8} /> : <Menu size={22} strokeWidth={1.8} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mega Menu: About */}
      {activeMenu === 'about' && (
        <div className="sram-megamenu sram-megamenu-about">
          <div className="sram-megamenu-body">
            <div className="sram-megamenu-intro">
              <img
                src="/icons/stripes-decor.svg"
                alt=""
                className="sram-intro-stripes"
                aria-hidden="true"
              />
              <span className="sram-intro-eyebrow">ABOUT THE GROUP</span>
              <h3 className="sram-intro-title">Purpose-led enterprise</h3>
              <p className="sram-intro-desc">
                Learn how SRAM India Group brings together diverse businesses with
                shared governance and long-term ambition.
              </p>
              <a
                href="#philosophy"
                className="sram-intro-cta"
                onClick={(e) => {
                  e.preventDefault();
                  handleAnchorClick('#philosophy');
                }}
              >
                <span>Discover the group</span>
                <ArrowRight size={14} />
              </a>
            </div>
            <div className="sram-about-grid">
              {ABOUT_LINKS.map((item) => (
                <a
                  key={item.title}
                  href={item.href}
                  className="sram-about-card"
                  onClick={(e) => {
                    e.preventDefault();
                    handleAnchorClick(item.href);
                  }}
                >
                  <div className="sram-about-card-title">{item.title}</div>
                  <div className="sram-about-card-sub">{item.subtitle}</div>
                  <span className="sram-about-card-arrow">
                    Explore <ArrowRight size={14} />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mega Menu: Industries */}
      {activeMenu === 'industries' && (
        <div className="sram-megamenu">
          <div className="sram-megamenu-body">
            <div className="sram-megamenu-intro">
              <img
                src="/icons/stripes-decor.svg"
                alt=""
                className="sram-intro-stripes"
                aria-hidden="true"
              />
              <span className="sram-intro-eyebrow">OUR INDUSTRIES</span>
              <h3 className="sram-intro-title">Industries we operate in</h3>
              <p className="sram-intro-desc">
                One group, many sectors. Explore the industries where SRAM India
                Group builds, operates and grows.
              </p>
              <a
                href="#industries"
                className="sram-intro-cta"
                onClick={(e) => {
                  e.preventDefault();
                  handleAnchorClick('#industries');
                }}
              >
                <span>View all industries</span>
                <ArrowRight size={14} />
              </a>
            </div>

            <div className="sram-industry-grid">
              {INDUSTRIES_MENU.map((ind) => {
                const isSelected = activeIndustry === ind.id;
                return (
                  <a
                    key={ind.id}
                    href={`/industries?industry=${ind.id}`}
                    className={`sram-industry-card ${isSelected ? 'is-selected' : ''}`}
                    onMouseEnter={() => setActiveIndustry(ind.id)}
                    onClick={(e) => {
                      e.preventDefault();
                      handleIndustrySelect(ind.id);
                    }}
                  >
                    <div className="sram-industry-top">
                      <div className={`sram-industry-icon accent-${ind.accent}`}>
                        <img src={ind.icon} alt="" />
                      </div>
                      <span className="sram-count-chip">{ind.count}</span>
                    </div>
                    <div className="sram-industry-text">
                      <div className="sram-industry-title">{ind.title}</div>
                      <div className="sram-industry-companies">{ind.companies}</div>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          <div className="sram-megamenu-footer">
            <span className="sram-megamenu-meta">12 companies · 8 industries</span>
            <a
              href="#businesses"
              className="sram-megamenu-footer-link"
              onClick={(e) => {
                e.preventDefault();
                handleAnchorClick('#businesses');
              }}
            >
              <span>Browse all companies</span>
              <ArrowRight size={14} />
            </a>
          </div>
        </div>
      )}

      {/* Mega Menu: Companies */}
      {activeMenu === 'companies' && (
        <div className="sram-megamenu">
          <div className="sram-megamenu-body">
            <div className="sram-megamenu-intro">
              <img
                src="/icons/stripes-decor.svg"
                alt=""
                className="sram-intro-stripes"
                aria-hidden="true"
              />
              <span className="sram-intro-eyebrow">OUR COMPANIES</span>
              <h3 className="sram-intro-title">12 companies, one group</h3>
              <p className="sram-intro-desc">
                From construction and metals to wellness and hospitality, explore
                every company in the SRAM India Group.
              </p>
              <a
                href="#businesses"
                className="sram-intro-cta"
                onClick={(e) => {
                  e.preventDefault();
                  handleAnchorClick('#businesses');
                }}
              >
                <span>View all companies</span>
                <ArrowRight size={14} />
              </a>
            </div>

            <div className="sram-companies-columns">
              {COMPANIES_MENU.map((col, colIdx) => (
                <div key={colIdx} className="sram-company-col">
                  {col.map((company) => (
                    <a
                      key={company.name}
                      href="#businesses"
                      className="sram-company-row"
                      onClick={(e) => {
                        e.preventDefault();
                        handleAnchorClick('#businesses');
                      }}
                    >
                      <span
                        className={`sram-company-bar accent-${company.accent}`}
                        aria-hidden="true"
                      />
                      <div className="sram-company-info">
                        <span className="sram-company-name">{company.name}</span>
                        <span className="sram-company-sector">{company.sector}</span>
                      </div>
                      <ArrowRight size={16} className="sram-company-arrow" />
                    </a>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="sram-megamenu-footer">
            <span className="sram-megamenu-meta">
              Looking for a specific company? Browse A–Z
            </span>
            <a
              href="#businesses"
              className="sram-megamenu-footer-link"
              onClick={(e) => {
                e.preventDefault();
                handleAnchorClick('#businesses');
              }}
            >
              <span>View all companies</span>
              <ArrowRight size={14} />
            </a>
          </div>
        </div>
      )}

      {createPortal(
        <div
          className={`sram-mobile-overlay ${mobileOpen ? 'is-open' : ''}`}
          aria-hidden={!mobileOpen}
          inert={!mobileOpen}
        >
          <button
            type="button"
            className="sram-mobile-backdrop"
            aria-hidden="true"
            tabIndex={-1}
            onClick={() => setMobileOpen(false)}
          />
          <div
            id="mobile-navigation"
            className="sram-mobile-drawer"
            ref={mobileDrawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            tabIndex={-1}
          >
            <div className="sram-mobile-drawer-head">
              <span>Menu</span>
              <button
                type="button"
                ref={mobileCloseRef}
                className="sram-mobile-close"
                aria-label="Close menu"
                tabIndex={mobileOpen ? 0 : -1}
                onClick={() => setMobileOpen(false)}
              >
                <X size={22} />
              </button>
            </div>
            <div className="sram-mobile-nav">
              {/* About */}
              <div className="sram-mobile-group">
                <button
                  type="button"
                  className={`sram-mobile-accordion-btn ${isActivePage('#philosophy') ? 'is-active' : ''}`}
                  aria-expanded={mobileAccordion === 'about'}
                  onClick={() =>
                    setMobileAccordion((prev) => (prev === 'about' ? null : 'about'))
                  }
                >
                  <span className="sram-mobile-item-label">
                    <Info size={19} />
                    <span>About</span>
                  </span>
                  <ChevronDown
                    size={20}
                    className={`sram-mobile-chevron ${mobileAccordion === 'about' ? 'is-open' : ''}`}
                  />
                </button>
                {mobileAccordion === 'about' && (
                  <div className="sram-mobile-sublist">
                    {ABOUT_LINKS.map((item) => (
                      <a
                        key={item.title}
                        href={item.href}
                        className="sram-mobile-subitem"
                        onClick={(e) => {
                          e.preventDefault();
                          handleAnchorClick(item.href);
                        }}
                      >
                        <span className="sram-mobile-dot dot-navy" />
                        <span>{item.title}</span>
                      </a>
                    ))}
                  </div>
                )}
              </div>

              {/* Industries */}
              <div className="sram-mobile-group">
                <button
                  type="button"
                  className={`sram-mobile-accordion-btn ${mobileAccordion === 'industries' ? 'is-open' : ''} ${isActivePage('#industries') ? 'is-active' : ''}`}
                  aria-expanded={mobileAccordion === 'industries'}
                  onClick={() =>
                    setMobileAccordion((prev) =>
                      prev === 'industries' ? null : 'industries'
                    )
                  }
                >
                  <span className="sram-mobile-item-label">
                    <Factory size={19} />
                    <span>Industries</span>
                  </span>
                  <ChevronDown
                    size={20}
                    className={`sram-mobile-chevron ${mobileAccordion === 'industries' ? 'is-open' : ''}`}
                  />
                </button>
                {mobileAccordion === 'industries' && (
                  <div className="sram-mobile-sublist">
                    {INDUSTRIES_MENU.map((ind) => (
                      <Link
                        key={ind.id}
                        to={`/industries?industry=${ind.id}`}
                        className="sram-mobile-subitem"
                        onClick={() => {
                          setMobileOpen(false);
                          if (location.pathname === '/industries') {
                            window.scrollTo({ top: 0, behavior: 'instant' });
                          }
                        }}
                      >
                        <span className={`sram-mobile-dot dot-${ind.accent}`} />
                        <span>{ind.title}</span>
                      </Link>
                    ))}
                    <a
                      href="#industries"
                      className="sram-mobile-viewall"
                      onClick={(e) => {
                        e.preventDefault();
                        handleAnchorClick('#industries');
                      }}
                    >
                      <span>View all industries</span>
                      <ArrowRight size={14} />
                    </a>
                  </div>
                )}
              </div>

              {/* Companies */}
              <div className="sram-mobile-group">
                <button
                  type="button"
                  className={`sram-mobile-accordion-btn ${isActivePage('#businesses') ? 'is-active' : ''}`}
                  aria-expanded={mobileAccordion === 'companies'}
                  onClick={() =>
                    setMobileAccordion((prev) =>
                      prev === 'companies' ? null : 'companies'
                    )
                  }
                >
                  <span className="sram-mobile-item-label">
                    <Building2 size={19} />
                    <span>Companies</span>
                  </span>
                  <ChevronDown
                    size={20}
                    className={`sram-mobile-chevron ${mobileAccordion === 'companies' ? 'is-open' : ''}`}
                  />
                </button>
                {mobileAccordion === 'companies' && (
                  <div className="sram-mobile-sublist">
                    {allCompanies.map((company) => (
                      <a
                        key={company.name}
                        href="#businesses"
                        className="sram-mobile-subitem"
                        onClick={(e) => {
                          e.preventDefault();
                          handleAnchorClick('#businesses');
                        }}
                      >
                        <span className={`sram-mobile-dot dot-${company.accent}`} />
                        <span>{company.name}</span>
                      </a>
                    ))}
                  </div>
                )}
              </div>

              <a
                href="#direction"
                className={`sram-mobile-plain-link ${isActivePage('#direction') ? 'is-active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleAnchorClick('#direction');
                }}
              >
                <span className="sram-mobile-item-label">
                  <Leaf size={19} />
                  <span>Sustainability</span>
                </span>
              </a>

              <a
                href="#news-media"
                className={`sram-mobile-plain-link ${isActivePage('#news-media') ? 'is-active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleAnchorClick('#news-media');
                }}
              >
                <span className="sram-mobile-item-label">
                  <Newspaper size={19} />
                  <span>News &amp; Media</span>
                </span>
              </a>
            </div>

            <div className="sram-mobile-utility">
              {UTILITY_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className={`sram-mobile-util-link ${isActivePage(link.href) ? 'is-active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleAnchorClick(link.href);
                  }}
                >
                  <span className="sram-mobile-item-label">
                    {link.label === 'Investors' && <BriefcaseBusiness size={17} />}
                    {link.label === 'Careers' && <Users size={17} />}
                    {link.label === 'Media' && <Newspaper size={17} />}
                    <span>{link.label}</span>
                  </span>
                </a>
              ))}
            </div>

            <a
              href="#contact"
              className={`sram-contact-pill sram-mobile-cta ${isActivePage('#contact') ? 'is-active' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                handleAnchorClick('#contact');
              }}
            >
              <Mail size={16} />
              <span>Contact Us</span>
              <ArrowRight size={16} />
            </a>
          </div>
        </div>,
        document.body
      )}
    </header>
  );
}
