import { useEffect, useState, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowRight, FileCheck, Upload, X } from 'lucide-react';
import { useViewportReveal } from '../../../hooks/useViewportReveal';
import './CareersPageContent.css';

const EXPERIENCE_LEVELS = [
  'Fresher / Entry Level',
  '1–3 Years',
  '3–5 Years',
  '5–10 Years',
  '10+ Years',
];

const DEPARTMENTS = [
  'Construction & Engineering',
  'Metals & Rare Earth',
  'Clean Energy & Mobility',
  'Technology & Innovation',
  'Trading & Consulting',
  'Health & Agri-Sciences',
  'Hospitality',
  'Social Welfare',
  'Corporate, Finance & HR',
];

const FORM_SECTIONS = [
  { id: 'personal', label: 'Personal details' },
  { id: 'professional', label: 'Professional interest' },
  { id: 'profile', label: 'Your profile' },
];

const RESUME_FORMATS = '.pdf,.doc,.docx';
const MAX_RESUME_BYTES = 5 * 1024 * 1024;

function focusFormTarget(target, scrollTarget = target) {
  if (!target) return;
  const headerHeight = document.querySelector('.sram-header')?.offsetHeight ?? 0;
  const top = scrollTarget.getBoundingClientRect().top + window.scrollY - headerHeight - 24;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  target.focus({ preventScroll: true });
  window.scrollTo({ top: Math.max(0, top), behavior: reducedMotion ? 'instant' : 'smooth' });
}

function FormFeedback({ status, section }) {
  if (status?.section !== section) return null;

  return (
    <p
      id="career-form-feedback"
      className={`sram-cp-status is-${status.type}`}
      role={status.type === 'error' ? 'alert' : 'status'}
    >
      {status.text}
    </p>
  );
}

function CareerPhoto({ variant, src, alt, enabled }) {
  const [loaded, setLoaded] = useState(false);
  const photoRef = useViewportReveal({ enabled: enabled && loaded });

  return (
    <div ref={photoRef} className={`sram-cp-v3-img-${variant}`} data-viewport-reveal-scope>
      <div className="sram-cp-v3-photo" data-viewport-reveal="item">
        <img src={src} alt={alt} onLoad={() => setLoaded(true)} />
      </div>
    </div>
  );
}

export default function CareersPageContent({ introComplete = true }) {
  const { hash } = useLocation();
  const [roleSearch, setRoleSearch] = useState('');
  const [showRegisterForm, setShowRegisterForm] = useState(hash === '#register-interest-panel');
  const [activeStep, setActiveStep] = useState('personal');
  const [dragActive, setDragActive] = useState(false);
  const [resumeFile, setResumeFile] = useState(null);
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState(null);
  const fileInputRef = useRef(null);
  const resumeButtonRef = useRef(null);
  const registerButtonRef = useRef(null);
  const panelHeadingRef = useRef(null);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    mobile: '',
    currentLocation: '',
    qualification: '',
    experience: '',
    department: '',
    preferredLocation: '',
  });

  const introRef = useViewportReveal({ enabled: introComplete });
  const panelRef = useViewportReveal({ enabled: showRegisterForm });

  useEffect(() => {
    if (showRegisterForm) focusFormTarget(panelHeadingRef.current, panelRef.current);
  }, [showRegisterForm]);

  const closeRegisterForm = () => {
    setShowRegisterForm(false);
    registerButtonRef.current?.focus();
  };

  const scrollToStep = (stepId) => {
    setActiveStep(stepId);
    focusFormTarget(document.getElementById(`section-${stepId}`));
  };

  const fieldFeedback = (field) => status?.field === field
    ? { 'aria-invalid': true, 'aria-describedby': 'career-form-feedback' }
    : {};

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status?.field === name || status?.type === 'notice') setStatus(null);
  };

  const handleFileSelect = (file) => {
    if (!file) return;
    const validExt = /\.(pdf|doc|docx)$/i.test(file.name);
    if (!validExt) {
      setStatus({
        type: 'error',
        section: 'profile',
        field: 'resume',
        text: 'Choose a PDF, DOC or DOCX resume.',
      });
      return;
    }
    if (file.size > MAX_RESUME_BYTES) {
      setStatus({
        type: 'error',
        section: 'profile',
        field: 'resume',
        text: 'Resume file size must be 5 MB or less.',
      });
      return;
    }
    setResumeFile(file);
    if (status?.field === 'resume' || status?.type === 'notice') setStatus(null);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer?.files?.[0];
    if (file) handleFileSelect(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const controls = e.currentTarget.elements;
    const showError = (section, field, text, target = controls.namedItem(field)) => {
      setStatus({ type: 'error', section, field, text });
      setActiveStep(section);
      focusFormTarget(target);
    };

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim());
    const fieldChecks = [
      ['personal', 'fullName', formData.fullName.trim(), 'Enter your full name.'],
      ['personal', 'email', emailValid, 'Enter a valid email address.'],
      ['personal', 'mobile', formData.mobile.trim(), 'Enter your mobile number.'],
      ['personal', 'currentLocation', formData.currentLocation.trim(), 'Enter your current location.'],
      ['professional', 'qualification', formData.qualification.trim(), 'Enter your highest qualification.'],
      ['professional', 'experience', formData.experience, 'Select your experience level.'],
      ['professional', 'department', formData.department, 'Select your preferred business or department.'],
    ];
    const invalid = fieldChecks.find(([, , valid]) => !valid);
    if (invalid) {
      const [section, field, , message] = invalid;
      showError(section, field, message);
      return;
    }

    if (!resumeFile) {
      showError('profile', 'resume', 'Attach your resume before continuing.', resumeButtonRef.current);
      return;
    }

    if (!consent) {
      showError('profile', 'consent', 'Please confirm your consent before continuing.');
      return;
    }

    setStatus({
      type: 'notice',
      section: 'profile',
      text: 'Online registration is currently unavailable. Your details are still in this form.',
    });
  };

  return (
    <div className="sram-careers-page">
      {/* CAREERS V3 Intro & Role Search Section */}
      <section
        ref={introRef}
        className="sram-cp-v3"
        data-viewport-reveal-scope
      >
        <div className="sram-cp-container">
          <h1 className="sram-cp-v3-title" data-viewport-reveal="group">
            <span data-viewport-reveal-part>Where could your</span>
            <span data-viewport-reveal-part>ambition take you?</span>
          </h1>

          {/* 2-Image Visual Row */}
          <div className="sram-cp-v3-gallery">
            <CareerPhoto
              variant="wide"
              src="/images/home/news-2.png"
              alt="Engineers collaborating in a workshop"
              enabled={introComplete}
            />
            <CareerPhoto
              variant="side"
              src="/images/home/advance-2.png"
              alt="Clean mobility and automotive innovation"
              enabled={introComplete}
            />
          </div>

          {/* Narrative & Flow */}
          <div className="sram-cp-v3-narrative">
            <div data-viewport-reveal="group">
              <h2 className="sram-cp-v3-heading" data-viewport-reveal-part>
                One group. Many possible futures.
              </h2>
              <p className="sram-cp-v3-sub" data-viewport-reveal-part>
                Bring your perspective to a diverse world of enterprise.
              </p>
            </div>

            <div className="sram-cp-v3-flow-box" data-viewport-reveal="group">
              <p className="sram-cp-v3-flow" data-viewport-reveal-part>
                Discover → Develop → Contribute
              </p>
              <p className="sram-cp-v3-flow-sub" data-viewport-reveal-part>
                Explore roles across our businesses and find work that matches
                your interests.
              </p>
            </div>
          </div>

          {/* Find your next role */}
          <div className="sram-cp-v3-roles">
            <h2 className="sram-cp-v3-heading" data-viewport-reveal="item">Find your next role.</h2>

            <div className="sram-cp-v3-search-row">
              <label htmlFor="career-role-search" className="sr-only">
                Search roles, business, or location
              </label>
              <input
                id="career-role-search"
                type="text"
                value={roleSearch}
                onChange={(e) => setRoleSearch(e.target.value)}
                placeholder="Search roles / business / location"
              />
            </div>

            <div className="sram-cp-v3-vacancy-row" data-viewport-reveal="item">
              {roleSearch.trim()
                ? `No open vacancies matching "${roleSearch.trim()}" right now — register your interest below.`
                : 'Current vacancies will be published here.'}
            </div>

            <div className="sram-cp-v3-action-row" data-viewport-reveal="item">
              <button
                ref={registerButtonRef}
                type="button"
                className={`sram-cp-v3-register-btn ${
                  showRegisterForm ? 'is-open' : ''
                }`}
                aria-expanded={showRegisterForm}
                aria-controls="register-interest-panel"
                onClick={() => {
                  if (showRegisterForm) closeRegisterForm();
                  else {
                    setActiveStep('personal');
                    setShowRegisterForm(true);
                  }
                }}
              >
                <span>Register your interest</span>
                <span className="sram-cp-v3-box-arrow" aria-hidden="true">
                  ↗
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Expandable Register Your Interest Form Panel */}
      {showRegisterForm && (
        <section
          ref={panelRef}
          id="register-interest-panel"
          className="sram-cp-expand-wrap"
          aria-labelledby="career-panel-heading"
        >
          <div className="sram-cp-panel-shell">
            <header className="sram-cp-hero">
              <div>
                <h2 ref={panelHeadingRef} id="career-panel-heading" className="sram-cp-title" tabIndex={-1}>
                  Your next chapter starts here.
                </h2>
                <p className="sram-cp-subtitle">
                  Tell us about yourself and the opportunities you’re interested in across our businesses.
                </p>
              </div>
              <button
                type="button"
                className="sram-cp-close-btn"
                onClick={closeRegisterForm}
              >
                <span>Close</span>
                <X size={16} aria-hidden="true" />
              </button>
            </header>

            <nav className="sram-cp-stepper" aria-label="Form sections">
              {FORM_SECTIONS.map(({ id, label }, index) => (
                <button
                  key={id}
                  type="button"
                  className="sram-cp-step"
                  aria-current={activeStep === id ? 'step' : undefined}
                  aria-controls={`section-${id}`}
                  onClick={() => scrollToStep(id)}
                >
                  <span className="sram-cp-step-number" aria-hidden="true">{index + 1}</span>
                  <span>{label}</span>
                </button>
              ))}
            </nav>

            <form className="sram-cp-form" onSubmit={handleSubmit} noValidate>
              <p className="sram-cp-required">Fields marked * are required.</p>

              <section
                id="section-personal"
                className="sram-cp-group"
                aria-labelledby="career-personal-heading"
                tabIndex={-1}
                onFocus={() => setActiveStep('personal')}
              >
                <h3 id="career-personal-heading" className="sram-cp-group-label" data-viewport-reveal="item">
                  About you
                </h3>

                <div className="sram-cp-grid-2">
                  <div className="sram-cp-field">
                    <label htmlFor="career-fullname">Full name *</label>
                    <input
                      id="career-fullname"
                      name="fullName"
                      type="text"
                      value={formData.fullName}
                      onChange={handleChange}
                      autoComplete="name"
                      {...fieldFeedback('fullName')}
                      required
                    />
                  </div>

                  <div className="sram-cp-field">
                    <label htmlFor="career-email">Email address *</label>
                    <input
                      id="career-email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      autoComplete="email"
                      {...fieldFeedback('email')}
                      required
                    />
                  </div>

                  <div className="sram-cp-field">
                    <label htmlFor="career-mobile">Mobile number *</label>
                    <input
                      id="career-mobile"
                      name="mobile"
                      type="tel"
                      value={formData.mobile}
                      onChange={handleChange}
                      autoComplete="tel"
                      {...fieldFeedback('mobile')}
                      required
                    />
                  </div>

                  <div className="sram-cp-field">
                    <label htmlFor="career-location">Current location *</label>
                    <input
                      id="career-location"
                      name="currentLocation"
                      type="text"
                      value={formData.currentLocation}
                      onChange={handleChange}
                      {...fieldFeedback('currentLocation')}
                      required
                    />
                  </div>
                </div>
                <FormFeedback status={status} section="personal" />
              </section>

              <section
                id="section-professional"
                className="sram-cp-group"
                aria-labelledby="career-professional-heading"
                tabIndex={-1}
                onFocus={() => setActiveStep('professional')}
              >
                <h3 id="career-professional-heading" className="sram-cp-group-label" data-viewport-reveal="item">
                  Professional interest
                </h3>

                <div className="sram-cp-grid-2">
                  <div className="sram-cp-field">
                    <label htmlFor="career-qualification">
                      Highest qualification *
                    </label>
                    <input
                      id="career-qualification"
                      name="qualification"
                      type="text"
                      value={formData.qualification}
                      onChange={handleChange}
                      {...fieldFeedback('qualification')}
                      required
                    />
                  </div>

                  <div className="sram-cp-field">
                    <label htmlFor="career-experience">
                      Experience level *
                    </label>
                    <select
                      id="career-experience"
                      name="experience"
                      value={formData.experience}
                      onChange={handleChange}
                      {...fieldFeedback('experience')}
                      required
                    >
                      <option value="">Select experience level</option>
                      {EXPERIENCE_LEVELS.map((lvl) => (
                        <option key={lvl} value={lvl}>
                          {lvl}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sram-cp-field">
                    <label htmlFor="career-department">
                      Preferred business / department *
                    </label>
                    <select
                      id="career-department"
                      name="department"
                      value={formData.department}
                      onChange={handleChange}
                      {...fieldFeedback('department')}
                      required
                    >
                      <option value="">Select business or department</option>
                      {DEPARTMENTS.map((dept) => (
                        <option key={dept} value={dept}>
                          {dept}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sram-cp-field">
                    <label htmlFor="career-pref-location">
                      Preferred work location
                    </label>
                    <input
                      id="career-pref-location"
                      name="preferredLocation"
                      type="text"
                      value={formData.preferredLocation}
                      onChange={handleChange}
                    />
                  </div>
                </div>
                <FormFeedback status={status} section="professional" />
              </section>

              <section
                id="section-profile"
                className="sram-cp-group sram-cp-group-profile"
                aria-labelledby="career-profile-heading"
                tabIndex={-1}
                onFocus={() => setActiveStep('profile')}
              >
                <h3 id="career-profile-heading" className="sram-cp-group-label" data-viewport-reveal="item">
                  Your profile
                </h3>

                <div className="sram-cp-field">
                  <p className="sram-cp-field-label" id="career-resume-label">Upload resume *</p>
                  <input
                    ref={fileInputRef}
                    id="career-resume"
                    type="file"
                    accept={RESUME_FORMATS}
                    aria-labelledby="career-resume-label"
                    hidden
                    onChange={(e) => {
                      handleFileSelect(e.target.files?.[0]);
                      e.target.value = '';
                    }}
                  />
                  <button
                    ref={resumeButtonRef}
                    type="button"
                    className={`sram-cp-dropzone ${
                      dragActive ? 'is-drag' : ''
                    } ${resumeFile ? 'has-file' : ''}`}
                    aria-describedby="career-resume-hint"
                    {...fieldFeedback('resume')}
                    onClick={() => fileInputRef.current?.click()}
                    onDragOver={(e) => {
                      e.preventDefault();
                      setDragActive(true);
                    }}
                    onDragLeave={(e) => {
                      if (!e.currentTarget.contains(e.relatedTarget)) setDragActive(false);
                    }}
                    onDrop={handleDrop}
                  >
                    <span className="sram-cp-file-icon" aria-hidden="true">
                      {resumeFile ? <FileCheck size={21} /> : <Upload size={21} />}
                    </span>
                    <span className="sram-cp-file-info">
                      <strong>{resumeFile ? resumeFile.name : 'Choose a file or drag it here'}</strong>
                      <span id="career-resume-hint">
                        {resumeFile
                          ? `${(resumeFile.size / (1024 * 1024)).toFixed(2)} MB · Choose to replace`
                          : 'PDF, DOC or DOCX · Up to 5 MB'}
                      </span>
                    </span>
                  </button>
                  {resumeFile && (
                    <button
                      type="button"
                      className="sram-cp-remove-file"
                      onClick={() => {
                        setResumeFile(null);
                        setStatus(null);
                        resumeButtonRef.current?.focus();
                      }}
                    >
                      Remove file
                    </button>
                  )}
                  {status?.field === 'resume' && <FormFeedback status={status} section="profile" />}
                </div>

                <div className="sram-cp-profile-decision">
                  <label className="sram-cp-consent">
                    <input
                      type="checkbox"
                      name="consent"
                      checked={consent}
                      {...fieldFeedback('consent')}
                      onChange={(e) => {
                        setConsent(e.target.checked);
                        if (status?.field === 'consent' || status?.type === 'notice') setStatus(null);
                      }}
                    />
                    <span>
                      I agree to the processing of my information for recruitment
                      purposes and have read the Privacy Policy.
                    </span>
                  </label>

                  {status?.field !== 'resume' && <FormFeedback status={status} section="profile" />}

                  <div className="sram-cp-form-actions">
                    <button type="submit" className="sram-cp-submit-bar">
                      <span>Register my interest</span>
                      <ArrowRight className="sram-cp-submit-arrow" size={17} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </section>
            </form>
          </div>
        </section>
      )}
    </div>
  );
}
