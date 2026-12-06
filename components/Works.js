'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { PROJECTS, CATEGORIES } from '@/lib/data';
import Modal from './Modal';

const GROUPS = [
  { key: 'dashboard', letter: 'A — 01', title: ['Dashboard,', 'IoT & Data'], desc: 'Sistem monitoring dan pelaporan yang dipakai tim lapangan setiap hari.', col: 'bl' },
  { key: 'web', letter: 'B — 02', title: ['Website', '& Aplikasi'], desc: 'Landing page, portofolio, portal instansi, undangan, sampai aplikasi POS.', col: 'or' },
  { key: 'brand', letter: 'C — 03', title: ['Branding,', 'F&B & Properti'], desc: 'Identitas visual, menu, poster, presentasi, dan company profile.', col: 'bl' },
];

function Card({ p, onOpen, size }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current; if (matchMedia('(hover: none)').matches) return;
    const rx = gsap.quickTo(el, 'rotateX', { duration: 0.6, ease: 'power3' }), ry = gsap.quickTo(el, 'rotateY', { duration: 0.6, ease: 'power3' });
    const img = el.querySelector('img');
    const mv = (e) => { const r = el.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5; ry(x * 10); rx(-y * 10); gsap.to(img, { x: x * -14, y: y * -14, scale: 1.08, duration: 0.6 }); };
    const lv = () => { rx(0); ry(0); gsap.to(img, { x: 0, y: 0, scale: 1, duration: 0.8 }); };
    el.addEventListener('mousemove', mv); el.addEventListener('mouseleave', lv);
    return () => { el.removeEventListener('mousemove', mv); el.removeEventListener('mouseleave', lv); };
  }, []);
  return (
    <button className={`w-card ${size || ''}`} onClick={() => onOpen(p)} data-cursor="Lihat detail">
      <span className="w-frame" ref={ref}><img src={`/work/${p.img}.png`} alt={p.title} loading="lazy" /><i className="w-go">↗</i></span>
      <b className="serif">{p.title}</b><em className="mono">{p.service}</em>
    </button>
  );
}

export default function Works() {
  const [cat, setCat] = useState('all');
  const [open, setOpen] = useState(null);
  const counts = useMemo(() => Object.fromEntries(CATEGORIES.map((c) => [c.key, c.key === 'all' ? PROJECTS.length : PROJECTS.filter((p) => p.cat === c.key).length])), []);
  const secRef = useRef(null);
  const tlsRef = useRef([]);
  const first = useRef(true);

  // ===== Rebuild swarm: kursor-kursor "membangun" kartu saat di-scroll =====
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger, SplitText);
    const sec = secRef.current, layer = sec.querySelector('.swarm');
    const curs = [...layer.querySelectorAll('.sw-cur')];
    const COL = ['#2448FF', '#FF6B2C', '#0B1020'];
    const pos = (el) => { const r = el.getBoundingClientRect(), L = sec.getBoundingClientRect(); return { x: r.left - L.left, y: r.top - L.top, w: r.width, h: r.height }; };
    const sts = [], boxesAll = [], splitsAll = [];
    sec.querySelectorAll('.w-group').forEach((g) => {
      const cards = [...g.querySelectorAll('.w-card')];
      const frames = cards.map((c) => c.querySelector('.w-frame'));
      const splits = cards.map((c) => SplitText.create(c.querySelector('b'), { type: 'chars' }));
      splitsAll.push(...splits);
      gsap.set(frames, { clipPath: 'inset(0% 100% 100% 0% round 22px)' });
      splits.forEach((sp) => gsap.set(sp.chars, { autoAlpha: 0 }));
      gsap.set(cards.map((c) => c.querySelector('em')), { autoAlpha: 0 });
      const boxes = cards.map(() => { const d = document.createElement('div'); d.className = 'sw-box'; layer.appendChild(d); return d; });
      boxesAll.push(...boxes);
      const tl = gsap.timeline({ paused: true });
      const lane = [0, 0.15, 0.3];
      cards.forEach((c, i) => {
        const k = i % 3, cur = curs[k], f = frames[i], box = boxes[i], b = c.querySelector('b'), em = c.querySelector('em');
        const t = lane[k], n = splits[i].chars.length, typing = Math.min(n * 0.022, 0.7);
        tl.set(box, { x: () => pos(f).x, y: () => pos(f).y, width: 0, height: 0, borderColor: COL[k], autoAlpha: 1 }, t)
          .to(cur, { x: () => pos(f).x, y: () => pos(f).y, autoAlpha: 1, duration: 0.55, ease: 'power3.inOut' }, t)
          .to(cur, { x: () => pos(f).x + pos(f).w, y: () => pos(f).y + pos(f).h, duration: 0.6, ease: 'power2.inOut' }, t + 0.55)
          .to(box, { width: () => pos(f).w, height: () => pos(f).h, duration: 0.6, ease: 'power2.inOut' }, t + 0.55)
          .to(f, { clipPath: 'inset(0% 0% 0% 0% round 22px)', duration: 0.7, ease: 'expo.out' }, t + 1.1)
          .to(cur, { x: () => pos(b).x + 4, y: () => pos(b).y + pos(b).h * 0.7, duration: 0.4, ease: 'power3.inOut' }, t + 1.15)
          .to(splits[i].chars, { autoAlpha: 1, duration: 0.01, stagger: typing / Math.max(n, 1) }, t + 1.5)
          .to(cur, { x: () => pos(b).x + pos(b).w, duration: typing, ease: 'none' }, t + 1.5)
          .to(em, { autoAlpha: 1, duration: 0.3 }, t + 1.5 + typing)
          .to(box, { autoAlpha: 0, duration: 0.4 }, t + 1.7);
        lane[k] = t + 1.6 + typing;
      });
      tl.to(curs, { autoAlpha: 0, duration: 0.4 }, '>');
      tlsRef.current.push(tl);
      sts.push(ScrollTrigger.create({ trigger: g, start: 'top 72%', onEnter: () => tl.play(), onLeaveBack: () => tl.timeScale(1.6).reverse() }));
    });
    return () => { sts.forEach((s) => s.kill()); tlsRef.current.forEach((t) => t.kill()); tlsRef.current = []; boxesAll.forEach((b) => b.remove()); splitsAll.forEach((s) => s.revert()); };
  }, []);

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    // filter dipakai: tampilkan semua kartu langsung, lalu animasi masuk biasa
    tlsRef.current.forEach((t) => t.progress(1).pause());
    gsap.set('.sw-cur, .sw-box', { autoAlpha: 0 });
    gsap.set('.w-frame', { clipPath: 'none' });
    gsap.set('.w-card b > div, .w-card em', { autoAlpha: 1 });
    gsap.fromTo('.w-group:not([hidden]) .w-card', { y: 50, rotateX: -12, autoAlpha: 0 }, { y: 0, rotateX: 0, autoAlpha: 1, duration: 0.9, stagger: 0.04, ease: 'expo.out' });
    ScrollTrigger.refresh();
  }, [cat]);
  const sizes = { dashboard: ['xl', 'sm', 'sm', 'md', 'md'] };
  const BRAND = { wahyujaya: 'md', kalani: 'md', flavory: 'sq2', wanpaku: 'sq2', alurtha: 'sq2', skin: 'md', deck: 'md' };
  return (
    <section className="works" id="karya" ref={secRef}>
      <div className="swarm" aria-hidden="true">
        {[["Desain","#2448FF"],["Build","#FF6B2C"],["Data","#0B1020"]].map(([l,c]) => (
          <div className="sw-cur" key={l}><svg width="22" height="22" viewBox="0 0 24 24"><path d="M3 2l7.5 19 2.6-7.9L21 10.5z" fill={c} stroke="#fff" strokeWidth="1.5" strokeLinejoin="round"/></svg><span style={{ background: c }}>{l}</span></div>
        ))}
      </div>
      <div className="wrap">
        <div className="sec-top">
          <span className="mono">(04) — Semua karya</span>
          <h2 className="serif split">Semua <em>karya</em><sup className="c-or">({PROJECTS.length})</sup></h2>
        </div>
        <div className="filters">
          {CATEGORIES.map((c) => (
            <button key={c.key} className={cat === c.key ? 'on' : ''} onClick={() => setCat(c.key)}>{c.label}<span>{counts[c.key]}</span></button>
          ))}
        </div>
        {GROUPS.map((g) => {
          const list = PROJECTS.filter((p) => p.cat === g.key);
          const sz = sizes[g.key];
          return (
            <div className="w-group" key={g.key} hidden={cat !== 'all' && cat !== g.key}>
              <aside>
                <span className={`mono c-${g.col}`}>{g.letter}</span>
                <h3 className="serif">{g.title[0]}<br />{g.title[1]}</h3>
                <span className={`pill mono pill-${g.col}`}>{list.length} karya</span>
                <p>{g.desc}</p>
              </aside>
              <div className={`w-grid w-grid-${g.key}`}>
                {list.map((p, k) => <Card key={p.id} p={p} onOpen={setOpen} size={g.key === 'brand' ? BRAND[p.id] : sz ? sz[k] : ''} />)}
              </div>
            </div>
          );
        })}
      </div>
      <Modal project={open} onClose={() => setOpen(null)} onNav={(d) => {
        const k = PROJECTS.findIndex((p) => p.id === open.id); setOpen(PROJECTS[(k + d + PROJECTS.length) % PROJECTS.length]);
      }} />
    </section>
  );
}
