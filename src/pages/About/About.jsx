import { useEffect } from 'react';
import AboutHero from '../../components/about/AboutHero/AboutHero';
import AboutStory from '../../components/about/AboutStory/AboutStory';
import AboutHorizon from '../../components/about/AboutHorizon/AboutHorizon';
import AboutTimeline from '../../components/about/AboutTimeline/AboutTimeline';
import AboutLeadership from '../../components/about/AboutLeadership/AboutLeadership';
import AboutEcosystem from '../../components/about/AboutEcosystem/AboutEcosystem';
import AboutContinues from '../../components/about/AboutContinues/AboutContinues';
import './About.css';

const ABOUT_META_TITLE = 'About Sram India Ayush | Ayurvedic Knowledge & Purpose';
const ABOUT_META_DESCRIPTION =
  'Learn why Sram India Ayush makes Ayurveda easier to understand, with natural ingredients and everyday wellness products.';

export default function AboutAyush({ showHubGrid = true }) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = ABOUT_META_TITLE;

    let metaTag = document.querySelector('meta[name="description"]');
    const createdMeta = !metaTag;
    const previousDescription = metaTag ? metaTag.getAttribute('content') : null;

    if (!metaTag) {
      metaTag = document.createElement('meta');
      metaTag.setAttribute('name', 'description');
      document.head.appendChild(metaTag);
    }
    metaTag.setAttribute('content', ABOUT_META_DESCRIPTION);

    return () => {
      document.title = previousTitle;
      if (createdMeta) {
        metaTag.remove();
      } else if (previousDescription !== null) {
        metaTag.setAttribute('content', previousDescription);
      } else {
        metaTag.removeAttribute('content');
      }
    };
  }, []);

  return (
    <div className="sram-ayush-page">
      <AboutHero />
      <AboutStory groupPage={!showHubGrid} />
      <AboutHorizon />
      <AboutTimeline />
      <AboutLeadership groupPage={!showHubGrid} />
      <AboutEcosystem groupPage={!showHubGrid} />
      <AboutContinues showHubGrid={showHubGrid} />
    </div>
  );
}
