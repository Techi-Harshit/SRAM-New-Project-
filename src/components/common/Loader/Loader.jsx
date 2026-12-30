import { useState, useEffect } from 'react';
import './Loader.css';

function LoadingEmblem() {
  return (
    <svg className="sram-loader-emblem" viewBox="0 0 480 380" aria-hidden="true">
      <defs>
        <path id="sram-loader-arc" d="M 55 318 A 205 205 0 1 1 425 318" />
      </defs>
      <text className="sram-loader-motto">
        <textPath href="#sram-loader-arc" startOffset="50%" textAnchor="middle" textLength="830" lengthAdjust="spacing">
          ARISE AWAKE &amp; STOP NOT TILL THE GOAL IS REACHED
        </textPath>
      </text>
      <g className="sram-loader-orange">
        <image href="/images/logo/emblem-1.svg" x="124" y="228" width="76" height="84" />
        <image href="/images/logo/emblem-2.svg" x="280" y="228" width="76" height="84" />
      </g>
      <g className="sram-loader-green">
        <image href="/images/logo/emblem-3.svg" x="164" y="248" width="54" height="82" />
        <image href="/images/logo/emblem-4.svg" x="262" y="248" width="54" height="82" />
      </g>
      <image className="sram-loader-blue" href="/images/logo/emblem-5.svg" x="200" y="262" width="80" height="97" />
      <g className="sram-loader-core">
        <image href="/images/logo/emblem-0.svg" x="193" y="170" width="94" height="94" />
        <image href="/images/logo/emblem-9.svg" x="217" y="194" width="46" height="46" />
        <image href="/images/logo/emblem-10.svg" x="228" y="202" width="24" height="30" />
        <image href="/images/logo/emblem-6.svg" x="249" y="162" width="31" height="31" />
        <image href="/images/logo/emblem-7.svg" x="181" y="197" width="23" height="23" />
        <image href="/images/logo/emblem-8.svg" x="259" y="240" width="20" height="20" />
      </g>
    </svg>
  );
}

export default function Loader({ onComplete }) {
  const [exiting, setExiting] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const tExit = setTimeout(() => setExiting(true), prefersReduced ? 350 : 2050);
    const tDone = setTimeout(() => {
      setDone(true);
      onComplete?.();
    }, prefersReduced ? 350 : 2450);

    return () => {
      clearTimeout(tExit);
      clearTimeout(tDone);
    };
  }, [onComplete]);

  if (done) return null;

  return (
    <div
      className={`sram-loader ${exiting ? 'is-exiting' : ''}`}
      role="status"
      aria-label="Loading SRAM India Group"
    >
      <div className="sram-loader-stage">
        <LoadingEmblem />
        <div className="sram-loader-wordmark">
          <span className="sram-loader-title">SRAM INDIA</span>
          <span className="sram-loader-sub">GROUP OF COMPANIES</span>
        </div>
      </div>
    </div>
  );
}
