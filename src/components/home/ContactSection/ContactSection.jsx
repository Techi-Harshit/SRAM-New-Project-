import { Link } from 'react-router-dom';
import { useRevealOnScroll } from '../../../hooks/useScroll';
import './ContactSection.css';

const CONVERSATION_PATHS = [
  { num: '01', label: 'Business & partnerships', to: '/companies' },
  { num: '02', label: 'Careers & talent', to: '/careers#register-interest-panel' },
  { num: '03', label: 'General enquiries' },
];

export default function ContactSection() {
  const [sectionRef, isVisible] = useRevealOnScroll();

  return (
    <section
      id="contact"
      ref={sectionRef}
      className={`sram-contact sram-reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="sram-contact-inner">
        <div
          style={{ '--stagger': 0 }}
          className="sram-contact-left sram-stagger-left"
        >
          <h2 className="sram-contact-heading">
            <span>What could we</span>
            <span>build together?</span>
          </h2>
          <p className="sram-contact-lead">Start with a conversation.</p>
          <p className="sram-contact-sub">Choose where your conversation begins.</p>
          <p className="sram-contact-brand">SRAM INDIA GROUP</p>
        </div>

        <div className="sram-contact-right">
          <ul className="sram-contact-list">
            {CONVERSATION_PATHS.map((item, idx) => (
              <li
                key={item.num}
                style={{ '--stagger': idx + 1 }}
                className="sram-contact-item sram-stagger-right"
              >
                <Link
                  to={item.to ?? '/contact#contact-form'}
                  state={item.to ? undefined : { enquirySubject: item.label }}
                  className="sram-contact-link"
                >
                  <span className="sram-contact-num">{item.num}</span>
                  <span className="sram-contact-label">{item.label}</span>
                  <span className="sram-contact-arrow" aria-hidden="true">
                    ↗
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <p className="sram-contact-note">Contact details to be confirmed</p>
        </div>
      </div>
    </section>
  );
}
