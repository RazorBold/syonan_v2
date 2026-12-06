import { SERVICES, PROJECTS } from '@/lib/data';
export default function Services() {
  const count = { dashboard: PROJECTS.filter((p) => p.cat === 'dashboard').length, web: PROJECTS.filter((p) => p.cat === 'web').length, brand: PROJECTS.filter((p) => p.cat === 'brand').length };
  return (
    <section className="services" id="layanan">
      <div className="glow g-orange" />
      <div className="wrap">
        <div className="sec-top light row">
          <div><span className="mono">(06) — Layanan</span><h2 className="serif split">Yang kami <em>kerjakan</em></h2></div>
          <p>Mulai dari desain, sistem digital, hingga otomasi bisnis — semua untuk mendukung pertumbuhan bisnis Anda.</p>
        </div>
        <div className="s-grid">
          {SERVICES.map((s, i) => (
            <article className="s-card glass-dark tilt" key={s.t}>
              <span className="s-num serif">0{i + 1}</span>
              <i className={`s-ic ${i % 2 ? 'wh' : 'or'}`}>+</i>
              <h3 className="serif">{s.t}</h3>
              <p>{s.d}</p>
              <ul>{s.l.map((l) => <li key={l}>{l}</li>)}</ul>
              <div className="s-foot"><a href="#karya">Lihat {s.n} karya ↗</a><a href="#kontak" className="mono">Konsultasi</a></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
