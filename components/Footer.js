import { CONTACT, SERVICES } from '@/lib/data';
export default function Footer() {
  return (
    <footer className="footer">
      <div className="glow g-blue" /><div className="glow g-orange" />
      <div className="wrap ft-top">
        <div><a className="logo serif" href="#top">Synona.</a><p>Synona membantu bisnis bertumbuh melalui desain profesional dan solusi digital yang praktis.</p></div>
        <div><span className="mono">Navigasi</span>{[['Beranda', '#top'], ['Karya', '#karya'], ['Layanan', '#layanan'], ['Proses', '#proses'], ['Paket', '#paket'], ['FAQ', '#faq']].map(([t, h]) => <a key={t} href={h}>{t}</a>)}</div>
        <div><span className="mono">Layanan</span>{SERVICES.map((s) => <a key={s.t} href="#layanan">{s.t}</a>)}</div>
        <div><span className="mono">Kontak</span><a href={CONTACT.waLink}>{CONTACT.wa}</a><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a><span>{CONTACT.hours}</span><span>Indonesia</span></div>
      </div>
      <div className="wrap ft-bar mono"><span>© 2026 Synona. Seluruh hak cipta dilindungi.</span><span>Dibangun sebagai situs statis — cepat dimuat, mudah dirawat.</span></div>
      <div className="ft-big serif" aria-hidden="true">Synona.</div>
      <a className="wa-fab" href={CONTACT.waLink} target="_blank" rel="noreferrer" aria-label="WhatsApp">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="#fff"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.3 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.8.9c.3.1.4.2.5.3.1.2.1.6-.1 1.1z"/></svg>
      </a>
    </footer>
  );
}
