import { PLANS } from '@/lib/data';
export default function Pricing() {
  return (
    <section className="pricing" id="paket">
      <div className="glow g-blue" />
      <div className="wrap">
        <div className="sec-top row">
          <div><span className="mono">(08) — Paket layanan</span><h2 className="serif split">Cakupan yang jelas,<br /><em>harga dibahas bersama</em></h2></div>
          <p>Kami tidak memasang tarif tetap, karena setiap proyek punya lingkup yang berbeda. Pilih cakupan yang paling dekat dengan kebutuhan Anda, lalu kami susun penawarannya.</p>
        </div>
        <div className="pl-grid">
          {PLANS.map((p) => (
            <div className={`plan ${p.hot ? 'hot' : 'glass'} reveal-up`} key={p.n}>
              {p.hot && <span className="badge mono">Paling populer</span>}
              <h3 className="serif">{p.n}</h3><p className="pl-sub">{p.s}</p>
              <div className="pl-price"><b className="serif">Harga menyesuaikan kebutuhan</b><span>Ditentukan setelah lingkup jelas.</span></div>
              <ul>{p.f.map((f) => <li key={f}><i className={`ck ${p.hot ? 'or' : 'bl'}`}>✓</i>{f}</li>)}</ul>
              <a href="#kontak" className={`btn ${p.hot ? 'btn-white' : 'btn-ink'}`}>Diskusikan kebutuhan</a>
            </div>
          ))}
        </div>
        <div className="pl-bottom">
          <div className="pl-note glass"><b>Setiap proyek punya lingkup yang berbeda, jadi kami tidak memasang tarif tetap.</b> Ceritakan kebutuhan Anda — kami susun penawaran tertulis berisi ruang lingkup, biaya, dan timeline sebelum pengerjaan dimulai. Biaya domain, hosting, lisensi, dan layanan pihak ketiga ikut dirinci, tanpa biaya tersembunyi.</div>
          <div className="pl-cta"><div><h3 className="serif">Belum yakin masuk cakupan yang mana?</h3><p>Ceritakan saja — kami bantu tentukan lingkup &amp; perkiraan biayanya.</p></div><a href="#kontak" className="btn btn-white">Hubungi kami ↗</a></div>
        </div>
      </div>
    </section>
  );
}
