import { Link } from 'react-router-dom';
import { useViewportReveal } from '../../../hooks/useViewportReveal';
import './IndustryInquiry.css';

const ACTIONS = [
  'Explore a partnership',
  'Discuss a business enquiry',
  'Ask us anything about SRAM India Group  ',
];

export default function IndustryInquiry({ industryTitle }) {
  const sectionRef = useViewportReveal();

  return (
    <section ref={sectionRef} className="sram-ind-inq" aria-label="Industry enquiries">
      <div className="sram-ind-inq-inner">
        <div data-viewport-reveal="group">
          <p className="sram-ind-inq-eyebrow" data-viewport-reveal-part>GET IN TOUCH</p>
          <h2 className="sram-ind-inq-lead" data-viewport-reveal-part>Talk to us about your next build </h2>
        </div>

        <ul className="sram-ind-inq-list">
          {ACTIONS.map((action, index) => (
            <li
              key={action}
              data-viewport-reveal="item"
              style={{ '--reveal-delay': `${index * 55}ms` }}
            >
              <a
                href={`mailto:info@sramindiagroup.com?subject=${encodeURIComponent(`${action} - ${industryTitle}`)}`}
                className="sram-ind-inq-link"
              >
                <span>{action}</span>
                <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>

        <p className="sram-ind-inq-tail" data-viewport-reveal="item">
          Work with <span>SRAM India Developers</span> on buildings across India. 
        </p>

        <div data-viewport-reveal="item">
          <Link to="/companies" className="sram-ind-inq-cta sram-touch-target">
            <span>View all group companies</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
