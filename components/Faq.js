import { FAQ, CONTACT } from '@/lib/data';
export default function Faq() {
  return (
    <section className="faq" id="faq">
      <div className="wrap faq-wrap">
        <div className="faq-side">
          <span className="mono">(09) — FAQ</span>
          <h2 className="serif split">Pertanyaan yang sering <em className="c-or">diajukan</em></h2>
          <p>Belum menemukan jawabannya? Tanyakan langsung lewat WhatsApp, kami balas secepatnya.</p>
          <a className="btn btn-green" href={CONTACT.waLink} target="_blank" rel="noreferrer">Tanya lewat WhatsApp ↗</a>
        </div>
        <div className="faq-list">
          {FAQ.map(([q, a], i) => (
            <details key={q} open={i === 0} className="reveal-up">
              <summary><span className="mono">0{i + 1}</span><b className="serif">{q}</b><i /></summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
