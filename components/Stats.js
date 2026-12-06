const NAMES = [['PDAM Smart Meter', 'sans'], ['Wahyu Jaya', 'serif it'], ['Nexora', 'mono'], ['Burnt Butter', 'serif'], ['Kalani Villas', 'sans'], ['Hyarta', 'serif it'], ['Agusta', 'mono'], ['Flavory', 'serif']];
const STATS = [['24', 'Karya terpublikasi', 'Dashboard, web & brand', 'bl'], ['06', 'Kategori layanan', 'Dari desain ke sistem', 'or'], ['5', 'Tahap kerja jelas', 'Lingkup disepakati di awal', 'bl'], ['100%', 'Transparan', 'Tanpa biaya tersembunyi', 'or']];
export default function Stats() {
  return (
    <section className="stats">
      <div className="marquee"><div className="mq-track">
        {[...NAMES, ...NAMES].map(([n, c], i) => <span key={i} className={c}>{n}</span>)}
      </div></div>
      <div className="wrap stat-grid">
        {STATS.map(([a, b, c, col]) => (
          <div className="stat glass reveal-up" key={b}><b className={`serif c-${col}`} data-count={a}>{a}</b><strong>{b}</strong><span>{c}</span></div>
        ))}
      </div>
    </section>
  );
}
