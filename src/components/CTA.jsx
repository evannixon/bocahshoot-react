import useReveal from '../hooks/useReveal'

export default function CTA() {
  const ref = useReveal()

  return (
    <section className="cta">
      <h2 className="reveal" ref={ref}>Siap Beraksi?</h2>
      <a className="cta-btn" href="#booking">
        Pesan Sesi Sekarang
        <span aria-hidden="true">→</span>
      </a>
    </section>
  )
}
