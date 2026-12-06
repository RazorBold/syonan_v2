const POSTERS = [
  ['m-alurtha', 'AlurTha Identity', 'p1', 0.6], ['m-wahyujaya', 'Wahyu Jaya — 30 Years', 'p2', 1.2], ['m-flavory', 'Flavory', 'p3', 0.8],
  ['m-kalani', 'Kalani Villas', 'p4', 1.4], ['m-wanpaku', 'Wanpaku', 'p5', 0.5], ['m-skin', 'The Skin Committee', 'p6', 1.0],
];
export default function Brand() {
  return (
    <section className="brand">
      <div className="wrap">
        <div className="sec-top light">
          <span className="mono">(05) — Brand &amp; visual</span>
          <h2 className="serif split">Brand, poster <em>&amp; visual</em></h2>
          <p>Identitas, company profile, menu, dan materi promosi yang siap tayang.</p>
        </div>
      </div>
      <div className="b-stage">
        {POSTERS.map(([img, t, cls, sp]) => (
          <figure className={`b-poster ${cls}`} key={img} data-speed={sp}>
            <img src={`/work/${img}.png`} alt={t} loading="lazy" />
            <figcaption className="mono"><i className="dot wh" />{t}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
