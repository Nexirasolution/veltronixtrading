'use client';
import { useEffect, useState } from 'react';

export default function HeroChart() {
  const [v, setV] = useState(4.6);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setV((x) => Math.min(6.4, Math.max(2.8, +(x + (Math.random() - 0.5) * 0.5).toFixed(1)))), 1800);
    return () => clearInterval(t);
  }, []);
  const path = 'M0 150 C30 138 55 172 95 160 S150 108 190 122 S250 176 292 152 S352 98 395 116 S470 156 520 130';
  return (
    <div className="chart seq s3" role="img" aria-label="Sample temperature log staying inside the 2 to 8 degree range">
      <div className="chart-top">
        <div><small>Reefer container · 4C-2291</small><div className="readout">{v.toFixed(1)}<i>°C</i></div></div>
        <span className="ok">Within 2–8 °C</span>
      </div>
      <svg viewBox="0 0 520 260" preserveAspectRatio="none">
        <rect x="0" y="95" width="520" height="95" fill="rgba(15,142,168,.1)" />
        <line x1="0" y1="95" x2="520" y2="95" stroke="#c98418" strokeDasharray="5 6" strokeWidth="1.2" />
        <line x1="0" y1="190" x2="520" y2="190" stroke="#c98418" strokeDasharray="5 6" strokeWidth="1.2" />
        {[40, 80, 120, 160, 200, 240].map((y) => <line key={y} x1="0" x2="520" y1={y} y2={y} stroke="rgba(10,42,58,.08)" />)}
        <text x="6" y="88" fill="#c98418" fontSize="11">8 °C</text>
        <text x="6" y="206" fill="#c98418" fontSize="11">2 °C</text>
        <path className="trace" d={path} fill="none" stroke="#0f8ea8" strokeWidth="3" strokeLinecap="round" />
        <circle className="ring" cx="520" cy="130" r="9" fill="none" stroke="#0f8ea8" />
        <circle className="dot" cx="520" cy="130" r="6" fill="#0f8ea8" />
      </svg>
    </div>
  );
}