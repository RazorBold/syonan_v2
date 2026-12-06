'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { PROJECTS, HERO_RING } from '@/lib/data';

const ring = HERO_RING.map((id) => PROJECTS.find((p) => p.id === id));
const N = ring.length, STEP = 360 / N;

export default function Hero() {
  const root = useRef(null), ringRef = useRef(null);
  useEffect(() => {
    const el = root.current, rg = ringRef.current;
    const cards = [...rg.children];
    const s = { rot: 0, target: 0, vel: 0, intro: -140, z: -1400, tilt: 6 };
    let R = 0, dragging = false, lastX = 0;
    const layout = () => {
      const cw = cards[0].offsetWidth;
      R = (cw + 18) / (2 * Math.tan(Math.PI / N));
      cards.forEach((c, i) => { c.style.transform = `rotateY(${i * STEP}deg) translateZ(${-R}px)`; });
    };
    layout(); addEventListener('resize', layout);
    const tick = () => {
      if (!dragging) { s.target -= 0.03; s.target += s.vel; s.vel *= 0.93; }
      s.rot += (s.target - s.rot) * 0.08;
      const r = s.rot + s.intro;
      rg.style.transform = `translateZ(${R * 0.5 + s.z}px) rotateX(${s.tilt}deg) rotateY(${r}deg)`;
      cards.forEach((c, i) => {
        const a = Math.abs((((i * STEP + r) % 360) + 540) % 360 - 180);
        c.style.opacity = a > 95 ? 0 : 1 - Math.max(0, a - 40) / 70;
      });
    };
    gsap.ticker.add(tick);
    const down = (e) => { if (e.target.closest('a,button')) return; dragging = true; lastX = e.clientX; s.vel = 0; el.classList.add('drag'); };
    const move = (e) => { if (!dragging) return; const dx = e.clientX - lastX; lastX = e.clientX; s.target += dx * 0.1; s.vel = dx * 0.1; };
    const up = () => { dragging = false; el.classList.remove('drag'); };
    el.addEventListener('pointerdown', down); addEventListener('pointermove', move); addEventListener('pointerup', up);
    const tiltMove = (e) => {
      const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
      gsap.to(s, { tilt: 6 - y * 4, duration: 1, ease: 'power2.out', overwrite: 'auto' });
      gsap.to('.h-float', { x: (i) => x * (14 + i * 8), y: (i) => y * (10 + i * 6), duration: 1.2, ease: 'power3.out', overwrite: 'auto' });
    };
    el.addEventListener('mousemove', tiltMove);

    gsap.registerPlugin(SplitText);
    const h1 = el.querySelector('h1');
    const split = SplitText.create(h1.querySelectorAll('.h-line > span'), { type: 'chars' });
    gsap.set(split.chars, { autoAlpha: 0 });
    gsap.set(['.h-eyebrow', '.h-actions', '.h-quote', '.h-float', '.h-hint'], { autoAlpha: 0 });
    gsap.set('.h-bigword', { autoAlpha: 0, scale: 0.9 });
    const curs = [...el.querySelectorAll('.sw-cur')];
    const COL = ['#2448FF', '#FF6B2C', '#0B1020'];
    const pos = (n) => { const r = n.getBoundingClientRect(), L = el.getBoundingClientRect(); return { x: r.left - L.left, y: r.top - L.top, w: r.width, h: r.height }; };
    const visible = (n) => n && n.getBoundingClientRect().width > 0;
    const boxes = [];
    const build = (tl, start) => {
      const lanes = [
        [{ n: el.querySelector('.h-eyebrow') }, { n: h1, type: true }],
        [{ n: el.querySelector('.f-stat') }, { n: el.querySelector('.f-live') }, { n: el.querySelector('.f-badge') }],
        [{ n: el.querySelector('.h-actions') }, { n: el.querySelector('.h-quote') }],
      ];
      lanes.forEach((items, k) => {
        let t = start + k * 0.18; const cur = curs[k];
        tl.set(cur, { x: () => pos(el).w / 2 + (k - 1) * 120, y: () => pos(el).h * 0.55 }, start);
        items.forEach(({ n, type }) => {
          if (!visible(n)) return;
          const box = document.createElement('div'); box.className = 'sw-box'; el.querySelector('.swarm').appendChild(box); boxes.push(box);
          const P = () => pos(n);
          tl.set(box, { x: () => P().x - 8, y: () => P().y - 8, width: 0, height: 0, borderColor: COL[k], autoAlpha: 1 }, t)
            .to(cur, { x: () => P().x - 8, y: () => P().y - 8, autoAlpha: 1, duration: 0.5, ease: 'power3.inOut' }, t)
            .to(cur, { x: () => P().x + P().w + 8, y: () => P().y + P().h + 8, duration: 0.55, ease: 'power2.inOut' }, t + 0.5)
            .to(box, { width: () => P().w + 16, height: () => P().h + 16, duration: 0.55, ease: 'power2.inOut' }, t + 0.5);
          if (type) {
            const n2 = split.chars.length, dur = Math.min(n2 * 0.045, 1.2);
            tl.to(cur, { x: () => P().x, y: () => P().y + P().h * 0.35, duration: 0.35, ease: 'power3.inOut' }, t + 1.05)
              .to(split.chars, { autoAlpha: 1, duration: 0.01, stagger: dur / n2 }, t + 1.4)
              .to(cur, { keyframes: [{ x: () => P().x + P().w * 0.8, y: () => P().y + P().h * 0.35, duration: dur / 2, ease: 'none' }, { x: () => P().x + P().w, y: () => P().y + P().h * 0.85, duration: dur / 2, ease: 'none' }] }, t + 1.4)
              .to(box, { autoAlpha: 0, duration: 0.4 }, t + 1.4 + dur);
            t += 1.5 + dur;
          } else {
            tl.fromTo(n, { autoAlpha: 0, clipPath: 'inset(0% 100% 100% 0%)' }, { autoAlpha: 1, clipPath: 'inset(-20% -20% -20% -20%)', duration: 0.7, ease: 'expo.out' }, t + 1.05)
              .to(box, { autoAlpha: 0, duration: 0.4 }, t + 1.3);
            t += 1.2;
          }
        });
        tl.to(cur, { autoAlpha: 0, y: '+=30', duration: 0.5 }, t + 0.2);
      });
    };
    const intro = () => {
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
      tl.to(s, { intro: 0, z: 0, duration: 2.6 }, 0)
        .to('.h-bigword', { autoAlpha: 1, scale: 1, duration: 2 }, 0.2);
      build(tl, 0.7);
      tl.to('.h-hint', { autoAlpha: 1, duration: 1 }, '>-0.5')
        .add(() => { gsap.set('.h-float, .h-actions, .h-quote, .h-eyebrow', { clearProps: 'clipPath' }); boxes.forEach((b) => b.remove()); });
    };
    if (window.__synonaReady) intro(); else addEventListener('synona:ready', intro, { once: true });
    return () => { gsap.ticker.remove(tick); removeEventListener('resize', layout); removeEventListener('pointermove', move); removeEventListener('pointerup', up); };
  }, []);

  return (
    <section className="hero" id="top" ref={root} data-cursor="Drag ↔">
      <div className="glow g-blue" /><div className="glow g-orange" />
      <div className="swarm" aria-hidden="true">
        {[['Desain', '#2448FF'], ['Build', '#FF6B2C'], ['Data', '#0B1020']].map(([l, c]) => (
          <div className="sw-cur" key={l}><svg width="22" height="22" viewBox="0 0 24 24"><path d="M3 2l7.5 19 2.6-7.9L21 10.5z" fill={c} stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" /></svg><span style={{ background: c }}>{l}</span></div>
        ))}
      </div>
      <div className="h-bigword serif" aria-hidden="true">SYNONA</div>
      <div className="h-stage"><div className="h-ring" ref={ringRef}>
        {ring.map((p) => (<div className="h-card" key={p.id}><img src={`/work/${p.img}.png`} alt={p.title} draggable="false" /></div>))}
      </div></div>

      <div className="h-float glass f-stat"><b className="serif">24</b><span>karya<br />terpublikasi</span><i className="ic-arrow bl">↗</i></div>
      <div className="h-float glass f-live"><span className="mono"><i className="dot gr" />Live project</span><b>PDAM Smart Meter</b>
        <svg viewBox="0 0 210 24"><path d="M0 18 L35 14 65 16 95 10 125 12 155 6 185 8 210 2" /></svg></div>
      <a href="#karya" className="h-float f-badge mono">Lihat<br />karya ↗</a>

      <div className="h-copy">
        <p className="h-eyebrow mono">Hai, kami Synona Studio</p>
        <h1 className="serif"><span className="h-line"><span>Studio Desain</span></span><span className="h-line"><span>&amp; Sistem <em>Digital</em></span></span></h1>
        <div className="h-actions">
          <a href="#kontak" className="btn btn-ink"><i className="ic-arrow or">↗</i>Mulai proyek</a>
          <a href="#karya" className="btn btn-glass glass">Lihat karya</a>
        </div>
      </div>
      <div className="h-quote">
        <p className="serif">“Kami membantu bisnis yang peduli pada pelanggannya membangun <em>sistem yang tenang &amp; benar-benar</em> berguna — bukan sekadar ramai.”</p>
        <span className="serif sign">Synona</span>
      </div>
      <div className="h-hint mono">Drag · scroll ↓</div>
    </section>
  );
}
