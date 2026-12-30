import { Link } from 'react-router-dom';
import '../../styles/informationPage.css';

export default function LegalInformation({ title }) {
  return (
    <section className="sram-info-section" aria-labelledby="legal-information-title">
      <div className="sram-container">
        <h1 className="sram-info-title" id="legal-information-title">{title}</h1>
        <p className="sram-info-copy">
          The official document is pending publication. Please contact SRAM India Group
          with any questions.
        </p>
        <div className="sram-info-links">
          <Link className="sram-info-link" to="/contact">Contact SRAM India Group</Link>
        </div>
      </div>
    </section>
  );
}
