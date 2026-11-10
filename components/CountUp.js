'use client';
import { useEffect, useRef, useState } from 'react';

/** Animates numbers like "7+" or "120" from 0 when scrolled into view. Other text is shown as-is. */
export default function CountUp({ value }) {
  const m = String(value).match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/);
  const target = m ? parseFloat(m[2]) : 0;
  const [n, setN] = useState(target);
  const ref = useRef(null);
  useEffect(() => {
    if (!m || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setN(0);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now(), dur = 1400;
      const tick = (t) => {
        const k = Math.min(1, (t - t0) / dur);
        setN(target * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.5 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [value]);
  if (!m) return <span ref={ref}>{value}</span>;
  const dec = (m[2].split('.')[1] || '').length;
  return <span ref={ref}>{m[1]}{n.toFixed(dec)}{m[3]}</span>;
}
