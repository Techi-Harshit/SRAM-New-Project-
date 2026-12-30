import { useNavigate } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useViewportReveal } from '../../../hooks/useViewportReveal';
import './IndustryEnterprises.css';

export default function IndustryEnterprises({ industry }) {
  const navigate = useNavigate();
  const sectionRef = useViewportReveal({ contentKey: industry.id });

  return (
    <section ref={sectionRef} id="industry-enterprises" className="sram-ind-ent" aria-label="Enterprises in this industry">
      <div key={industry.id} className="sram-ind-ent-inner">
        <div data-viewport-reveal="group">
          <p className="sram-ind-ent-eyebrow" data-viewport-reveal-part>IN THIS INDUSTRY</p>
          <h2 className="sram-ind-ent-heading" data-viewport-reveal-part>
            {industry.heading}
          </h2>
          <p className="sram-ind-ent-overview" data-viewport-reveal-part>{industry.overview}</p>
        </div>

        <div className="sram-ind-ent-timeline">
          {industry.enterprises.map((ent, idx) => (
            <div
              key={ent.name}
              className="sram-ind-ent-item"
              data-viewport-reveal="item"
              style={{ '--reveal-delay': `${Math.min(idx, 3) * 65}ms`, '--item-index': idx }}
            >
              <div className="sram-ind-ent-meta">
                <span className="sram-ind-ent-label">
                  {String(idx + 1).padStart(2, '0')} / ENTERPRISE
                </span>
                <h3 className="sram-ind-ent-name">{ent.name}</h3>
                <p className="sram-ind-ent-focus">{ent.focus}</p>
              </div>

              <button
                type="button"
                className="sram-ind-ent-action"
                onClick={() => navigate('/companies')}
                aria-label={`View ${ent.name} in Companies`}
              >
                <ArrowUpRight size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
