export default function Hero() {
  return (
    <section className="hero" style={{ padding: 0 }}>
      <img
        className="hero-img"
        alt="Rider motor melintasi jalanan malam kota"
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBKLOpX-MfwzjMzdWI_3qDpcCFSZ7QqcQJ7mtzRJaly_5ZJCfa51mwLH_4ADXDAvjQm9XLtTHxhOefppNIQSqLELspOxkWEUVtdeJ413L6o60FnnOYNWV5EmTtTHg7MjUIvcnjgWldIDsK2iMhNBVvFvsLBXOgCqbHMbkQCpDyMx5zdKfjJox6NqOZ3HKd1jfdsqvREPa_3WMd-QLhEc461sTSOVDZIQ-sYlpWhxEPC25peAOVkg5IW"
        width={1600}
        height={900}
        loading="eager"
        fetchpriority="high"
        decoding="async"
      />
      <div className="hero-content">
        <span className="eyebrow">Fotografi Jalanan Surabaya — Budaya Ngabers</span>
        <h1>Dokumentasi Jalanan Paling Pro untuk Motor Kamu.</h1>
        <div className="hero-sub">
          <p>
            Satu fotografer, satu fokus: mengabadikan getaran aspal dan karakter
            pengendara di seluruh penjuru Surabaya.
          </p>
          <a className="nav-cta" href="#kategori">Lihat Portofolio</a>
        </div>
      </div>
      <div className="scroll-cue">
        <span>Scroll</span>
        <span className="bar"></span>
      </div>
    </section>
  )
}
