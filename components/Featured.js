'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROJECTS } from '@/lib/data';

const IDS = ['pdam', 'fleet', 'burntbutter', 'porto-syaiful'];
const KPI = {
  pdam: [['Total pelanggan', '12.568', '↑ 2,4%'], ['Perangkat online', '11.842', '94,2%']],
  fleet: [['Unit online', '12', '92,3%'], ['Sedang bergerak', '4', 'Live']],
  burntbutter: [['Pesanan hari ini', '6', 'Kalender'], ['Pembayaran', 'Rp 1,04 jt', 'Hari ini']],
  'porto-syaiful': [['Hero', '3D', 'Neon'], ['Navigasi', '1 halaman', 'Smooth']],
};
const items = IDS.map((id) => PROJECTS.find((p) => p.id === id));
const catLabel = { dashboard: 'Dashboard & IoT', web: 'Website & Aplikasi', brand: 'Branding' };

export default function Featured() {
  const root = useRef(null);
  const [i, setI] = useState(0);
  const idx = useRef(0);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px)', () => {
      const st = ScrollTrigger.create({
        trigger: root.current, start: 'top top', end: `+=${items.length * 80}%`, pin: true, scrub: true,
        onUpdate: (s) => {
          const n = Math.min(items.length - 1, Math.floor(s.progress * items.length));
          if (n !== idx.current) { idx.current = n; setI(n); }
          gsap.set('.fx-progress i', { scaleX: s.progress });
        },
      });
      return () => st.kill();
    });
    return () => mm.revert();
  }, []);
  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.fromTo('.fx-mock-main', { rotateY: -32, rotateX: 10, z: -200, autoAlpha: 0 }, { rotateY: -14, rotateX: 6, z: 0, autoAlpha: 1, duration: 1.2 })
      .fromTo('.fx-txt > *', { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: 0.06, duration: 0.9 }, 0)
      .fromTo('.fx-kpi', { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: 0.12, duration: 1 }, 0.25);
    return () => tl.kill();
  }, [i]);
  const p = items[i];
  const img = p.mock ? `/work/${p.mock}.png` : `/work/${p.img}.png`;
  return (
    <section className="featured" ref={root}>
      <div className="glow g-blue" /><div className="glow g-orange" />
      <div className="fx-head wrap">
        <span className="mono">(03) — Studi kasus unggulan</span>
        <span className="mono">{String(i + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}</span>
      </div>
      <div className="fx-body wrap">
        <div className="fx-txt" key={p.id}>
          <span className="chip glass-dark mono"><i className="dot or" />{catLabel[p.cat]}</span>
          <h2 className="serif">{p.title}</h2>
          <p>{p.desc}</p>
          <ul>{p.feats.map((f) => <li key={f} className="glass-dark"><i className="ck or">✓</i>{f}</li>)}</ul>
          <div className="fx-actions">
            <a href="#karya" className="btn btn-white"><i className="ic-arrow or">↗</i>Lihat semua karya</a>
            <a href="#kontak" className="btn btn-glass-dark">Diskusikan proyek</a>
          </div>
        </div>
        <div className="fx-scene">
          <img className="fx-mock-main" src={img} alt={p.title} key={img} />
          {KPI[p.id].map(([a, b, c], k) => (
            <div className={`fx-kpi glass-dark k${k}`} key={p.id + k}><span className="mono">{a}</span><b className="serif">{b}</b><em className="mono">{c}</em></div>
          ))}
        </div>
      </div>
      <div className="fx-tabs wrap">
        {items.map((it, k) => (
          <button key={it.id} className={`fx-tab glass-dark ${k === i ? 'on' : ''}`} onClick={() => setI(k)}>
            <img src={`/work/${it.img}.png`} alt="" /><span><b className="serif">{it.title}</b><em className="mono">{catLabel[it.cat]}</em></span>
          </button>
        ))}
      </div>
      <div className="fx-progress wrap"><i /></div>
    </section>
  );
}
