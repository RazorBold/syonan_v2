'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Cursor() {
  const dot = useRef(null), label = useRef(null);
  useEffect(() => {
    if (matchMedia('(hover: none)').matches) return;
    const xd = gsap.quickTo(dot.current, 'x', { duration: 0.15 }), yd = gsap.quickTo(dot.current, 'y', { duration: 0.15 });
    const xl = gsap.quickTo(label.current, 'x', { duration: 0.4 }), yl = gsap.quickTo(label.current, 'y', { duration: 0.4 });
    const move = (e) => { xd(e.clientX); yd(e.clientY); xl(e.clientX); yl(e.clientY + 34); };
    const over = (e) => {
      const t = e.target.closest('[data-cursor]');
      const link = e.target.closest('a,button');
      if (t) { label.current.textContent = t.dataset.cursor; gsap.to(label.current, { autoAlpha: 1, scale: 1, duration: 0.3 }); }
      else gsap.to(label.current, { autoAlpha: 0, scale: 0.6, duration: 0.25 });
      gsap.to(dot.current, { scale: link && !t ? 4 : 1, duration: 0.3 });
    };
    addEventListener('pointermove', move); addEventListener('pointerover', over);
    return () => { removeEventListener('pointermove', move); removeEventListener('pointerover', over); };
  }, []);
  return (<><div className="cursor" ref={dot} /><div className="cursor-label glass mono" ref={label} /></>);
}
