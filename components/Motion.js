'use client';
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

export default function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, SplitText);
    const ctx = gsap.context(() => {
      document.querySelectorAll('.split').forEach((h) => {
        const s = SplitText.create(h, { type: 'lines', mask: 'lines' });
        gsap.from(s.lines, { yPercent: 110, duration: 1.2, stagger: 0.1, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 85%' } });
      });
      // hero exit parallax
      gsap.to('.h-ring', { yPercent: -30, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to('.h-copy, .h-quote', { y: -120, autoAlpha: 0, ease: 'none', scrollTrigger: { trigger: '.hero', start: '30% top', end: 'bottom top', scrub: true } });
      // marquee
      gsap.to('.mq-track', { xPercent: -50, ease: 'none', duration: 40, repeat: -1 });
      // counters
      document.querySelectorAll('[data-count]').forEach((el) => {
        const raw = el.dataset.count; const n = parseFloat(raw); if (isNaN(n)) return;
        const suf = raw.replace(/[0-9.]/g, ''); const pad = raw.match(/^0/) ? 2 : 0; const o = { v: 0 };
        gsap.to(o, { v: n, duration: 1.6, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 90%' }, onUpdate: () => { el.textContent = String(Math.round(o.v)).padStart(pad, '0') + suf; } });
      });
      // brand posters: 3D drop-in + parallax
      gsap.utils.toArray('.b-poster').forEach((el) => {
        gsap.to(el, { y: () => -50 * parseFloat(el.dataset.speed || 1), ease: 'none', scrollTrigger: { trigger: '.brand', start: 'top bottom', end: 'bottom top', scrub: true } });
      });
      // services cards
      // process line
      gsap.from('.p-line i', { scaleX: 0, ease: 'none', scrollTrigger: { trigger: '.p-grid', start: 'top 85%', end: 'bottom 60%', scrub: true } });
      gsap.from('.ft-big', { yPercent: 40, autoAlpha: 0, ease: 'expo.out', duration: 1.6, scrollTrigger: { trigger: '.footer', start: 'top 80%' } });
    });
    // tilt cards
    const offs = [];
    if (!matchMedia('(hover: none)').matches) document.querySelectorAll('.tilt').forEach((el) => {
      const rx = gsap.quickTo(el, 'rotateX', { duration: 0.6, ease: 'power3' }), ry = gsap.quickTo(el, 'rotateY', { duration: 0.6, ease: 'power3' });
      const mv = (e) => { const r = el.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height; el.style.setProperty('--mx', x * 100 + '%'); el.style.setProperty('--my', y * 100 + '%'); ry((x - 0.5) * 12); rx(-(y - 0.5) * 12); };
      const lv = () => { rx(0); ry(0); };
      el.addEventListener('mousemove', mv); el.addEventListener('mouseleave', lv); offs.push(() => { el.removeEventListener('mousemove', mv); el.removeEventListener('mouseleave', lv); });
    });
    const refresh = () => ScrollTrigger.refresh();
    addEventListener('synona:ready', refresh); addEventListener('load', refresh);
    return () => { ctx.revert(); offs.forEach((f) => f()); };
  }, []);
  return null;
}
