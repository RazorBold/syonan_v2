'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function Nav() {
  const ref = useRef(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    let last = 0;
    const st = ScrollTrigger.create({ start: 0, end: 'max', onUpdate: (s) => {
      const y = s.scroll();
      gsap.to(ref.current, { yPercent: y > last && y > 400 ? -150 : 0, duration: 0.5, ease: 'power3.out', overwrite: 'auto' });
      ref.current.classList.toggle('scrolled', y > 40);
      last = y;
    } });
    return () => st.kill();
  }, []);
  return (
    <header className="nav" ref={ref}>
      <a href="#top" className="logo serif">Synona.</a>
      <div className="nav-status glass">
        <span><i className="dot or" />Menerima proyek baru / <b>2 Slot</b></span>
        <span className="sep" />
        <span><i className="dot bl" />Berbasis di / <b>Indonesia</b></span>
      </div>
      <nav className="nav-links">
        <a href="#karya">Karya</a><a href="#layanan">Layanan</a><a href="#proses">Proses</a><a href="#paket">Paket</a><a href="#kontak">Kontak</a>
      </nav>
    </header>
  );
}
