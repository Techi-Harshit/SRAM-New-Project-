import { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout/MainLayout';
import Home from '../pages/Home/Home';
import News from '../pages/News/News';
import Sustainability from '../pages/Sustainability/Sustainability';
import Companies from '../pages/Companies/Companies';
import Industries from '../pages/Industries/Industries';
import AboutAyush from '../pages/About/About';
import AboutGroup from '../pages/About/AboutGroup';
import LegalInformation from '../pages/LegalInformation/LegalInformation';
import Contact from '../pages/Contact/Contact';
import Careers from '../pages/Careers/Careers';
import Investors from '../pages/Investors/Investors';

function ScrollToTopOnNavigate() {
  const { pathname, hash, key } = useLocation();
  const anchorVisit = hash ? key : null;
  useEffect(() => {
    const anchor = hash ? document.getElementById(hash.slice(1)) : null;
    const headerHeight = document.querySelector('.sram-header')?.offsetHeight ?? 0;
    const top = anchor ? anchor.getBoundingClientRect().top + window.scrollY - headerHeight : 0;
    window.scrollTo({ top: Math.max(0, top), behavior: 'instant' });
  }, [pathname, hash, anchorVisit]);
  return null;
}

export default function AppRoutes({ introComplete }) {
  const { hash } = useLocation();
  const isLegacyAboutAnchor = hash === '#philosophy' || hash === '#leadership';

  return (
    <MainLayout>
      <ScrollToTopOnNavigate />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/news" element={<News introComplete={introComplete} />} />
        <Route path="/sustainability" element={<Sustainability />} />
        <Route path="/companies" element={<Companies />} />
        <Route path="/industries" element={<Industries />} />
        <Route
          path="/about"
          element={isLegacyAboutAnchor ? <Navigate to={`/${hash}`} replace /> : <AboutGroup />}
        />
        <Route path="/about/ayush" element={<AboutAyush />} />
        <Route path="/privacy" element={<LegalInformation title="Privacy policy" />} />
        <Route path="/terms" element={<LegalInformation title="Terms of use" />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/careers" element={<Careers introComplete={introComplete} />} />
        <Route path="/investors" element={<Investors />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </MainLayout>
  );
}
