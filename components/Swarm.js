'use client';
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Rebuild swarm untuk seluruh halaman: tiap section punya 3 kursor yang "membangun" elemennya saat di-scroll.
const SECTIONS = [
  { sel: '.stats', items: '.stat', col: ['#2448FF', '#FF6B2C', '#0B1020'] },
  { sel: '.featured', items: '.fx-tab', col: ['#FFFFFF', '#FF6B2C', '#8FA6FF'], start: 'top 40%' },
  { sel: '.brand', items: '.b-poster', col: ['#FFFFFF', '#2448FF', '#0B1020'] },
  { sel: '.services', items: '.s-card', col: ['#FFFFFF', '#FF6B2C', '#0B1020'] },
  { sel: '.process', items: '.p-card', col: ['#FF6B2C', '#2448FF', '#0B1020'] },
  { sel: '.pricing', items: '.plan, .pl-note, .pl-cta', col: ['#2448FF', '#FF6B2C', '#0B1020'] },
  { sel: '.faq', items: '.faq-side .btn, .faq details', col: ['#2448FF', '#FF6B2C', '#0B1020'] },
  { sel: '.contact', items: '.ct-card, .ct-form', col: ['#2448FF', '#FF6B2C', '#0B1020'] },
  { sel: '.footer', items: '.ft-top > div', col: ['#FFFFFF', '#FF6B2C', '#8FA6FF'] },
];
const LABELS = ['Desain', 'Build', 'Data'];
const ARROW = (c) => `<svg width="22" height="22" viewBox="0 0 24 24"><path d="M3 2l7.5 19 2.6-7.9L21 10.5z" fill="${c}" stroke="${c === '#FFFFFF' ? '#0B1020' : '#fff'}" stroke-width="1.5" stroke-linejoin="round"/></svg>`;

export default function Swarm() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const layer = document.createElement('div');
    layer.className = 'swarm swarm-page'; layer.setAttribute('aria-hidden', 'true');
    document.body.appendChild(layer);
    const pos = (n) => { const r = n.getBoundingClientRect(); return { x: r.left + scrollX, y: r.top + scrollY, w: r.width, h: r.height }; };
    const kill = [];
    SECTIONS.forEach((cfg) => {
      const sec = document.querySelector(cfg.sel); if (!sec) return;
      const items = [...sec.querySelectorAll(cfg.items)].filter((n) => n.getBoundingClientRect().width > 0);
      if (!items.length) return;
      const curs = cfg.col.map((c, k) => {
        const d = document.createElement('div'); d.className = 'sw-cur';
        d.innerHTML = `${ARROW(c)}<span style="background:${c};color:${c === '#FFFFFF' ? '#0B1020' : '#fff'}">${LABELS[k]}</span>`;
        layer.appendChild(d); return d;
      });
      const r = (n) => parseFloat(getComputedStyle(n).borderTopLeftRadius) || 16;
      gsap.set(items, { clipPath: (i, n) => `inset(0% 100% 100% 0% round ${r(n)}px)` });
      const tl = gsap.timeline({ paused: true });
      const lane = [0, 0.15, 0.3];
      items.forEach((n, i) => {
        const k = i % 3, cur = curs[k], t = lane[k], P = () => pos(n);
        const box = document.createElement('div'); box.className = 'sw-box'; layer.appendChild(box);
        tl.set(box, { x: () => P().x - 6, y: () => P().y - 6, width: 0, height: 0, borderColor: cfg.col[k], borderRadius: r(n) + 4, autoAlpha: 1 }, t)
          .to(cur, { x: () => P().x - 6, y: () => P().y - 6, autoAlpha: 1, duration: 0.5, ease: 'power3.inOut' }, t)
          .to(cur, { x: () => P().x + P().w + 6, y: () => P().y + P().h + 6, duration: 0.55, ease: 'power2.inOut' }, t + 0.5)
          .to(box, { width: () => P().w + 12, height: () => P().h + 12, duration: 0.55, ease: 'power2.inOut' }, t + 0.5)
          .to(n, { clipPath: `inset(0% 0% 0% 0% round ${r(n)}px)`, duration: 0.7, ease: 'expo.out' }, t + 1.0)
          .to(box, { autoAlpha: 0, duration: 0.4 }, t + 1.2);
        lane[k] = t + 1.1;
        kill.push(() => box.remove());
      });
      tl.to(curs, { autoAlpha: 0, y: '+=30', duration: 0.4 }, '>')
        .add(() => gsap.set(items, { clearProps: 'clipPath' }));
      const st = ScrollTrigger.create({
        trigger: sec, start: cfg.start || 'top 68%',
        onEnter: () => tl.timeScale(1).play(),
        onLeaveBack: () => { gsap.set(items, { clipPath: (i, n) => `inset(0% 0% 0% 0% round ${r(n)}px)` }); tl.timeScale(1.8).reverse(); },
      });
      kill.push(() => { st.kill(); tl.kill(); curs.forEach((c) => c.remove()); });
    });
    return () => { kill.forEach((f) => f()); layer.remove(); };
  }, []);
  return null;
}
