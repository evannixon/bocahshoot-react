export default function Navbar() {
  return (
    <nav>
      <div className="logo">
        Bocah<span className="dot">Shoot</span>
      </div>
      <div className="nav-links">
        <a href="#tentang">Tentang</a>
        <a href="#kategori">Kategori</a>
        <a href="#booking">Booking</a>
      </div>
      <a className="nav-cta" href="#booking">Pesan Sesi</a>
    </nav>
  )
}
