import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useRevealOnScroll } from '../../../hooks/useScroll';
import './ContactPageContent.css';

const TOPICS = [
  { id: 'business', label: 'Business & partnerships', to: '/companies' },
  { id: 'media', label: 'Media enquiries', to: '/news' },
  { id: 'investors', label: 'Investor relations', to: '/investors' },
  { id: 'careers', label: 'Careers & general enquiries', to: '/careers' },
];

const CONTACT_EMAIL = 'info@sramindiagroup.com';

export default function ContactPageContent() {
  const { state } = useLocation();
  const [selectedTopic, setSelectedTopic] = useState(state?.enquirySubject ?? '');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organisation: '',
    phone: '',
    message: '',
  });
  const [error, setError] = useState('');
  const [draftUrl, setDraftUrl] = useState('');

  const [heroRef, heroVisible] = useRevealOnScroll();
  const [topicsRef, topicsVisible] = useRevealOnScroll();
  const [formRef, formVisible] = useRevealOnScroll();

  const handleTopicSelect = (label) => {
    setSelectedTopic(label);
    setDraftUrl('');
    const el = document.getElementById('contact-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError('');
    setDraftUrl('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, organisation, phone, message } = formData;
    if (!name.trim() || !email.trim()) {
      setError('Enter your name and email address.');
      return;
    }
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!emailValid) {
      setError('Enter a valid email address.');
      return;
    }
    if (!message.trim()) {
      setError('Enter a message for your enquiry.');
      return;
    }

    const subject = selectedTopic || 'Website enquiry';
    const body = [
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      organisation.trim() && `Organisation: ${organisation.trim()}`,
      phone.trim() && `Phone: ${phone.trim()}`,
    ].filter(Boolean).join('\r\n') + `\r\n\r\n${message.trim()}`;
    setError('');
    setDraftUrl(`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
  };

  return (
    <div className="sram-contact-page">
      {/* Hero Band */}
      <section
        ref={heroRef}
        className={`sram-contact-hero sram-reveal ${heroVisible ? 'is-visible' : ''}`}
      >
        <div className="sram-contact-container">
          <h1
            style={{ '--stagger': 0 }}
            className="sram-contact-title sram-stagger-left"
          >
            Hello.
          </h1>
          <p
            style={{ '--stagger': 1 }}
            className="sram-contact-subtitle sram-stagger-left"
          >
            What would you like to build together?
          </p>
        </div>
      </section>

      {/* Navy Enquiry Topics Band */}
      <section
        ref={topicsRef}
        className={`sram-contact-topics sram-reveal ${topicsVisible ? 'is-visible' : ''}`}
        aria-label="Enquiry categories"
      >
        <div className="sram-contact-container">
          <p className="sram-contact-topics-eyebrow">I AM HERE TO DISCUSS</p>
          <ul className="sram-contact-topics-list">
            {TOPICS.map((topic, idx) => {
              const isActive = selectedTopic === topic.label;
              return (
                <li
                  key={topic.id}
                  style={{ '--stagger': idx + 1 }}
                  className="sram-contact-topic-item sram-stagger-right"
                >
                  <Link
                    to={topic.to}
                    className={`sram-contact-topic-btn ${isActive ? 'is-active' : ''}`}
                  >
                    <span className="sram-contact-topic-label">{topic.label}</span>
                    <span className="sram-contact-topic-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Form Band */}
      <section
        id="contact-form"
        ref={formRef}
        className={`sram-contact-form-section sram-reveal ${formVisible ? 'is-visible' : ''}`}
      >
        <div className="sram-contact-container">
          <h2
            style={{ '--stagger': 0 }}
            className="sram-contact-form-heading sram-stagger-left"
          >
            Introduce yourself.
          </h2>

          <form className="sram-contact-form" onSubmit={handleSubmit} noValidate>
            <div className="sram-contact-field">
              <label htmlFor="contact-name">Full name *</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                autoComplete="name"
                required
              />
            </div>

            <div className="sram-contact-field">
              <label htmlFor="contact-email">Email address *</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                required
              />
            </div>

            <div className="sram-contact-field">
              <label htmlFor="contact-org">Organisation (optional)</label>
              <input
                id="contact-org"
                name="organisation"
                type="text"
                value={formData.organisation}
                onChange={handleChange}
                autoComplete="organization"
              />
            </div>

            <div className="sram-contact-field">
              <label htmlFor="contact-phone">Phone (optional)</label>
              <input
                id="contact-phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                autoComplete="tel"
              />
            </div>

            <div className="sram-contact-field sram-contact-field-textarea">
              <label htmlFor="contact-message">Message *</label>
              <textarea
                id="contact-message"
                name="message"
                rows={3}
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            {error && <p className="sram-contact-status is-error" role="alert">{error}</p>}

            <div className="sram-contact-submit-wrap">
              <button type="submit" className="sram-contact-submit-btn">
                <span>Prepare email</span>
                <span className="sram-contact-submit-arrow" aria-hidden="true">
                  →
                </span>
              </button>
              {draftUrl && (
                <div role="status">
                  <p className="sram-contact-note">Your draft is ready. Review and send it from your email app.</p>
                  <a className="sram-contact-email-link" href={draftUrl}>Open email draft</a>
                </div>
              )}
              <p className="sram-contact-note">
                You can also email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
              </p>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
