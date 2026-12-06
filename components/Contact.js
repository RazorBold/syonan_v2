'use client';
import { useState } from 'react';
import { CONTACT, SERVICES } from '@/lib/data';

export default function Contact() {
  const [err, setErr] = useState('');
  const submit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (!f.get('agree')) { setErr('Centang persetujuan data terlebih dahulu.'); return; }
    setErr('');
    const lines = [
      'Halo Synona, saya ingin mengirim permintaan proyek:',
      `Nama: ${f.get('name')}`, `Email: ${f.get('email')}`,
      f.get('company') && `Perusahaan/brand: ${f.get('company')}`, f.get('wa') && `WhatsApp: ${f.get('wa')}`,
      `Layanan: ${f.get('service')}`, f.get('budget') && `Anggaran: ${f.get('budget')}`, f.get('time') && `Target waktu: ${f.get('time')}`,
      `Kebutuhan: ${f.get('detail')}`,
    ].filter(Boolean).join('\n');
    window.open(`${CONTACT.waLink}?text=${encodeURIComponent(lines)}`, '_blank');
  };
  return (
    <section className="contact" id="kontak">
      <div className="glow g-orange" /><div className="glow g-blue" />
      <div className="wrap ct-wrap">
        <div className="ct-side">
          <span className="mono">(10) — Hubungi kami</span>
          <h2 className="serif split">Siap memulai <em>proyek Anda?</em></h2>
          <p>Ceritakan kebutuhan Anda. Kami akan menghubungi Anda kembali untuk membahas ruang lingkup, biaya, dan timeline sebelum pengerjaan dimulai.</p>
          <a className="ct-card glass" href={CONTACT.waLink} target="_blank" rel="noreferrer"><i className="c-dot gr" /><span><em className="mono">Chat WhatsApp</em><b>{CONTACT.wa}</b><small>Respons lebih cepat</small></span><i className="ic-arrow ink">↗</i></a>
          <a className="ct-card glass" href={`mailto:${CONTACT.email}`}><i className="c-dot bl" /><span><em className="mono">Email</em><b>{CONTACT.email}</b><small>Untuk brief dan dokumen</small></span><i className="ic-arrow ink">↗</i></a>
          <div className="ct-card glass"><i className="c-dot or" /><span><em className="mono">Jam operasional</em><b>{CONTACT.hours}</b><small>Zona waktu WIB</small></span></div>
        </div>
        <form className="ct-form glass" onSubmit={submit}>
          <h3 className="serif">Kirim permintaan proyek</h3>
          <p>Isi form berikut, kami akan menghubungi Anda secepatnya.</p>
          <div className="f-row">
            <label>Nama lengkap *<input name="name" required placeholder="Nama Anda" /></label>
            <label>Email *<input name="email" type="email" required placeholder="nama@email.com" /></label>
          </div>
          <div className="f-row">
            <label>Nama perusahaan / brand<input name="company" placeholder="Opsional" /></label>
            <label>Nomor WhatsApp<input name="wa" placeholder="Opsional" /></label>
          </div>
          <label>Jenis layanan *<select name="service" required defaultValue=""><option value="" disabled>Pilih layanan</option>{SERVICES.map((s) => <option key={s.t}>{s.t}</option>)}<option>Lainnya</option></select></label>
          <div className="f-row">
            <label>Kisaran anggaran<select name="budget" defaultValue=""><option value="">Opsional</option><option>&lt; Rp 2 juta</option><option>Rp 2 – 5 juta</option><option>Rp 5 – 15 juta</option><option>&gt; Rp 15 juta</option></select></label>
            <label>Target waktu<select name="time" defaultValue=""><option value="">Opsional</option><option>&lt; 1 minggu</option><option>1 – 2 minggu</option><option>2 – 4 minggu</option><option>Fleksibel</option></select></label>
          </div>
          <label>Detail kebutuhan *<textarea name="detail" required rows={4} placeholder="Ceritakan kebutuhan Anda secara detail..." /></label>
          <label className="f-check"><input type="checkbox" name="agree" /> Saya setuju data yang saya kirim digunakan Synona untuk menindaklanjuti permintaan ini. *</label>
          {err && <p className="f-err">{err}</p>}
          <button className="btn btn-blue wide" type="submit"><i className="ic-arrow or">↗</i>Kirim permintaan via WhatsApp</button>
        </form>
      </div>
    </section>
  );
}
