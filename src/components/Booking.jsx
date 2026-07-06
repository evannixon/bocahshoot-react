import { useState } from 'react'
import useReveal from '../hooks/useReveal'

// TODO: ganti dengan nomor WhatsApp asli BocahShoot (format: 62 diikuti nomor tanpa 0 di depan)
const WA_NUMBER = '6282132603211'

const PACKAGES = {
  sunmori: {
    name: 'Sunmori',
    tag: 'Pagi Hari — Suramadu & Kenjeran',
    price: 'Rp 350rb',
    priceRaw: 'Rp350.000',
    duration: '2–3 jam',
    lokasi: 'Suramadu / Kenjeran',
    output: '15 foto edit + semua foto mentah',
    desc: 'Sesi motret santai saat sunmori pagi. Cocok buat kamu yang mau dokumentasi rombongan atau motor pribadi dengan cahaya pagi yang hangat.',
  },
  rolling: {
    name: 'Rolling City',
    tag: 'Malam Hari — Tunjungan & Kya-Kya',
    price: 'Rp 400rb',
    priceRaw: 'Rp400.000',
    duration: '2 jam',
    lokasi: 'Tunjungan / Kya-Kya',
    output: '15 foto edit + semua foto mentah',
    desc: 'Sesi malam kota dengan latar neon dan gedung tua Surabaya. Pas buat yang mau kesan sinematik dan editorial.',
  },
  sirkuit: {
    name: 'Sesi Sirkuit',
    tag: 'Track Day — Sirkuit Kenpark',
    price: 'Rp 500rb',
    priceRaw: 'Rp500.000',
    duration: 'Menyesuaikan jadwal track day',
    lokasi: 'Sirkuit Kenpark, Surabaya',
    output: '20 foto edit + semua foto mentah',
    desc: 'Dokumentasi aksi kecepatan tinggi di lintasan. Fokus menangkap kemiringan, ekspresi, dan detail motor saat trek.',
  },
}

export default function Booking() {
  const headRef = useReveal()
  const gridRef = useReveal()
  const [activeKey, setActiveKey] = useState('sunmori')
  const pkg = PACKAGES[activeKey]

  const message = encodeURIComponent(
    `Halo BocahShoot! Saya mau pesan sesi "${pkg.name}" (${pkg.priceRaw}). Boleh dibantu info jadwal yang kosong?`
  )
  const waHref = `https://wa.me/${WA_NUMBER}?text=${message}`

  return (
    <section id="booking">
      <div className="section-head reveal" ref={headRef}>
        <h2>Pesan Sesi</h2>
        <p>Pilih paket di kiri, detailnya muncul di kanan, lalu konfirmasi langsung lewat WhatsApp.</p>
      </div>
      <div className="booking-grid reveal" ref={gridRef}>
        <div className="package-list" role="tablist" aria-label="Pilihan paket sesi">
          {Object.entries(PACKAGES).map(([key, p]) => (
            <button
              key={key}
              type="button"
              className={`package-card${key === activeKey ? ' active' : ''}`}
              role="tab"
              aria-selected={key === activeKey}
              onClick={() => setActiveKey(key)}
            >
              <span>
                <span className="pk-name">{p.name}</span>
                <span className="pk-price">{p.price} — {p.duration}</span>
              </span>
              <span className="pk-arrow" aria-hidden="true">→</span>
            </button>
          ))}
        </div>

        <div className="package-detail">
          <span className="stack-tag pd-tag">{pkg.tag}</span>
          <h3>{pkg.name}</h3>
          <p className="pd-desc">{pkg.desc}</p>
          <div className="pd-facts">
            <div><span className="pd-label">Harga</span><span className="pd-value">{pkg.priceRaw}</span></div>
            <div><span className="pd-label">Durasi</span><span className="pd-value">{pkg.duration}</span></div>
            <div><span className="pd-label">Lokasi</span><span className="pd-value">{pkg.lokasi}</span></div>
            <div><span className="pd-label">Output</span><span className="pd-value">{pkg.output}</span></div>
          </div>
          <a className="wa-btn" href={waHref} target="_blank" rel="noopener noreferrer">
            Konfirmasi via WhatsApp <span aria-hidden="true">→</span>
          </a>
          <p className="booking-note">
            Klik tombol di atas untuk chat langsung — pesan sudah terisi otomatis sesuai paket yang kamu pilih.
          </p>
        </div>
      </div>
    </section>
  )
}
