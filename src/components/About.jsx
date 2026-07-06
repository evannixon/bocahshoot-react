import useReveal from '../hooks/useReveal'

export default function About() {
  const headRef = useReveal()
  const gridRef = useReveal()

  return (
    <section id="tentang">
      <div className="section-head reveal" ref={headRef}>
        <h2>Tentang Fotografer</h2>
        <p>Satu orang di balik lensa, fokus penuh pada satu kota.</p>
      </div>
      <div className="about-grid reveal" ref={gridRef}>
        <div className="about-img">
          <img
            alt="Fotografer BocahShoot memegang kamera"
            src="https://images.unsplash.com/photo-1676304917549-5c42b40779a2?fm=jpg&q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.1.0"
            width={1200}
            height={1500}
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="about-body">
          <span className="stack-tag">Surabaya, Jawa Timur</span>
          <h3>Bagas — Pendiri BocahShoot</h3>
          <p>
            Sejak 2021, saya keliling jalanan Surabaya bareng komunitas motor
            buat nangkep momen yang jarang keliatan orang lain: keringat
            sebelum sunrise, pantulan lampu kota jam 2 pagi, dan adrenalin di
            tikungan terakhir.
          </p>
          <p>
            Semua sesi saya pegang sendiri dari awal sampai foto jadi — tanpa
            tim, tanpa antrean panjang, biar hasilnya tetap personal.
          </p>
          <div className="about-stats">
            <div><strong>150+</strong><span>Sesi Selesai</span></div>
            <div><strong>4 Thn</strong><span>Pengalaman</span></div>
            <div><strong>100%</strong><span>Dikerjakan Sendiri</span></div>
          </div>
        </div>
      </div>
    </section>
  )
}
