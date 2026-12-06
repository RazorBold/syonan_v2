'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { CONTACT } from '@/lib/data';

export default function Modal({ project: p, onClose, onNav }) {
  const ref = useRef(null);
  const [shot, setShot] = useState(0);
  useEffect(() => { setShot(0); }, [p]);
  useEffect(() => {
    if (!p) return;
    document.documentElement.style.overflow = 'hidden';
    gsap.fromTo(ref.current.querySelector('.m-panel'), { y: 60, rotateX: 8, autoAlpha: 0 }, { y: 0, rotateX: 0, autoAlpha: 1, duration: 0.7, ease: 'expo.out' });
    gsap.fromTo(ref.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 });
    const key = (e) => { if (e.key === 'Escape') onClose(); if (e.key === 'ArrowRight') onNav(1); if (e.key === 'ArrowLeft') onNav(-1); };
    addEventListener('keydown', key);
    return () => { document.documentElement.style.overflow = ''; removeEventListener('keydown', key); };
  }, [p, onClose, onNav]);
  if (!p) return null;
  const shots = [p.img, ...(p.extra || [])];
  const msg = encodeURIComponent(`Halo Synona, saya tertarik membuat proyek serupa "${p.title}".`);
  return (
    <div className="modal" ref={ref} onClick={(e) => e.target === ref.current && onClose()}>
      <div className="m-panel glass">
        <div className="m-media">
          <img src={`/work/${shots[shot]}.png`} alt={p.title} key={shots[shot]} />
          {shots.length > 1 && <div className="m-thumbs">{shots.map((s, k) => <button key={s} className={k === shot ? 'on' : ''} onClick={() => setShot(k)}><img src={`/work/${s}.png`} alt="" /></button>)}</div>}
        </div>
        <div className="m-info">
          <button className="m-close" onClick={onClose} aria-label="Tutup">✕</button>
          <span className="mono muted">Portofolio / {p.service}</span>
          <h3 className="serif">{p.title}</h3>
          <p>{p.desc}</p>
          <div className="m-meta"><span className="mono">Layanan</span><b>{p.service}</b></div>
          <span className="mono muted">Yang ada di dalamnya</span>
          <ul>{p.feats.map((f) => <li key={f}><i className="ck bl">✓</i>{f}</li>)}</ul>
          <div className="m-actions">
            <a className="btn btn-blue" href={`${CONTACT.waLink}?text=${msg}`} target="_blank" rel="noreferrer"><i className="ic-arrow wh">↗</i>Diskusikan proyek serupa</a>
            <button className="btn btn-outline" onClick={() => onNav(1)}>Berikutnya →</button>
          </div>
        </div>
      </div>
    </div>
  );
}
