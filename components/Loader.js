'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Loader() {
  const root = useRef(null);
  useEffect(() => {
    const el = root.current;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const count = { v: 0 };
    const num = el.querySelector('.ld-count');
    const words = ['Memuat karya digital', 'Merakit dashboard', 'Menyusun kartu kaca', 'Siap dibuka'];
    const tag = el.querySelector('.ld-tag');
    const done = () => {
      document.body.classList.remove('is-loading');
      window.__synonaReady = true;
      window.dispatchEvent(new Event('synona:ready'));
    };
    gsap.set('.ld-word span', { yPercent: 110 });
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, onComplete: () => { el.style.display = 'none'; } });
    tl.to('.ld-word span', { yPercent: 0, duration: 1.1, stagger: 0.06 }, 0.1)
      .from('.ld-meta span', { autoAlpha: 0, y: 10, stagger: 0.12, duration: 0.8 }, 0.5)
      .to(count, { v: 100, duration: reduce ? 0.3 : 2.1, ease: 'power2.inOut',
        onUpdate: () => { num.textContent = String(Math.round(count.v)).padStart(3, '0'); tag.textContent = words[Math.min(3, Math.floor(count.v / 26))]; } }, 0.2)
      .to('.ld-bar i', { scaleX: 1, duration: reduce ? 0.3 : 2.1, ease: 'power2.inOut' }, 0.2)
      .to('.ld-word span', { yPercent: -110, duration: 0.7, stagger: 0.03, ease: 'expo.in' }, '>-0.05')
      .to(['.ld-meta', '.ld-count', '.ld-bar', '.ld-tag'], { autoAlpha: 0, duration: 0.35 }, '<')
      .add(done, '>-0.15')
      .to('.ld-top', { yPercent: -100, duration: 1.25, ease: 'expo.inOut' }, '<')
      .to('.ld-bot', { yPercent: 100, duration: 1.25, ease: 'expo.inOut' }, '<');
    return () => tl.kill();
  }, []);
  return (
    <div className="loader" ref={root} aria-hidden="true">
      <div className="ld-top" /><div className="ld-bot" />
      <div className="ld-center">
        <div className="ld-word">{'Synona'.split('').map((c, i) => <span key={i}>{c}</span>)}<span className="it">.</span></div>
        <div className="ld-meta mono"><span>Design</span><span>Build</span><span>Automate</span></div>
      </div>
      <div className="ld-tag mono">Memuat karya digital</div>
      <div className="ld-bar"><i /></div>
      <div className="ld-count">000</div>
    </div>
  );
}
