import { useEffect } from 'react';
import {
  useLocation,
  useNavigationType,
  useSearchParams,
} from 'react-router-dom';
import { INDUSTRIES_DATA } from '../../data/industries';
import ManyWorldsHero from '../../components/industries/ManyWorldsHero/ManyWorldsHero';
import IndustryStage from '../../components/industries/IndustryStage/IndustryStage';
import IndustryEnterprises from '../../components/industries/IndustryEnterprises/IndustryEnterprises';
import IndustryInquiry from '../../components/industries/IndustryInquiry/IndustryInquiry';

export default function Industries() {
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  const navigationType = useNavigationType();

  const industryParam = searchParams.get('industry');
  const matchedIndex = industryParam
    ? INDUSTRIES_DATA.findIndex((item) => item.id === industryParam)
    : 0;
  const activeIndex = matchedIndex >= 0 ? matchedIndex : 0;
  const activeIndustry = INDUSTRIES_DATA[activeIndex] || INDUSTRIES_DATA[0];
  const scrollToken = location.state?.scrollToBanner;

  useEffect(() => {
    if (!scrollToken || navigationType === 'POP') return undefined;

    const timer = window.setTimeout(() => {
      const banner = document.getElementById('industry-banner');
      if (!banner) return;
      const header = document.querySelector('.sram-header');
      const headerOffset = header ? header.getBoundingClientRect().height : 0;
      const targetTop =
        banner.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
    }, 80);

    return () => window.clearTimeout(timer);
  }, [scrollToken, industryParam, navigationType]);

  const handleSelectIndustry = (index) => {
    const selected = INDUSTRIES_DATA[index];
    if (!selected) return;
    setSearchParams({ industry: selected.id });
  };

  return (
    <>
      <ManyWorldsHero />
      <IndustryStage
        industries={INDUSTRIES_DATA}
        activeIndex={activeIndex}
        onSelect={handleSelectIndustry}
      />
      <IndustryEnterprises industry={activeIndustry} />
      <IndustryInquiry industryTitle={activeIndustry.title} />
    </>
  );
}
