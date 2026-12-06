import { STEPS } from '@/lib/data';
export default function Process() {
  return (
    <section className="process" id="proses">
      <div className="wrap">
        <div className="sec-top"><span className="mono">(07) — Proses kerja</span>
          <h2 className="serif split">Cara mudah bekerja <em className="c-or">dengan Synona</em></h2>
          <p>Proses yang jelas dan terstruktur, supaya Anda tahu persis apa yang terjadi di setiap tahap.</p></div>
        <div className="p-line"><i /></div>
        <div className="p-grid">
          {STEPS.map(([t, d], i) => (
            <div className="p-step" key={t}>
              <span className={`p-dot ${i % 2 ? 'bl' : 'or'}`}>0{i + 1}</span>
              <div className="p-card glass"><h3 className="serif">{t}</h3><p>{d}</p><span className="mono c-bl">Tahap 0{i + 1}</span></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
