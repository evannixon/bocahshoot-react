import { useEffect, useRef } from 'react'
import useReveal from '../hooks/useReveal'

const CATEGORIES = [
  {
    num: '01',
    tag: 'Suramadu & Kenjeran',
    title: 'Sunmori',
    desc: 'Menangkap getaran berkendara di pagi hari sekitar Suramadu dan Kenjeran. Cahaya hangat, rute pemandangan indah, dan kebersamaan dalam kelompok.',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDm9YZNheIS9L4jb_X_R6AKb_TdBDuyXljAOUJAYcbQzSyOHb5KtbOuEryjj0k5yYD-iobQMzcXCEFAYdTK5zb_9gn-esbWOeFRfzpFfAvit10lIQn4BHGuq5qO9oC8vrPt1SGa-etJzI4DNEIsb0tlnna8uf5lB0BlW_LBgd--VfNtSfXQRRHalRHxu1PzGv6hlwgv5wugXAimtWWyU__yzoqG2gDtSri_RJMUjqzv4WhZatwR0mVq',
  },
  {
    num: '02',
    tag: 'Tunjungan & Kya-Kya',
    title: 'Rolling City',
    desc: 'Fotografi malam di jantung kota — sepanjang Tunjungan dan Kya-Kya. Pantulan neon, latar industrial, dan jiwa Surabaya setelah gelap.',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCY2aefPhs--ONtxDH0uFbyWSuQk9eRQI6_gODJwDuS1_fIRRINu1zw2yAIuUOVCj7a_dGxZsYGTLa9X12wiUOVjZTVqIc9eKsMIqjVKgSFyvGv087PPTjnl-jx_17HXW72cqFj8MQVhn3S2rdlNEte2OP6og_b2vPJJkNxXs-rfeGqlG1ZtN8i9Dti4riWpHWl31ewT7y9UhavpSoaksxWb7JrnhuxsU1uRcXDl_y9T9Iw3Awwf8tI',
  },
  {
    num: '03',
    tag: 'Sirkuit Kenpark',
    title: 'Sesi Sirkuit',
    desc: 'Aksi kecepatan tinggi di Sirkuit Kenpark, Surabaya. Mengabadikan momen kemiringan ekstrem dan adrenalin murni di atas lintasan.',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDmpvzYahWS_mKmRK5xH9ALFTS6wZQ6Byy88C_r1rqx6JLSd3VbKpKc-v3g5_9TOnld00eSLnHXteCoLQU9PA6p0UNkNb2vegK29lkVvgV5Wf65kvua7VBxcYixK6SxGuS7KcAUsK6NW9O7ndDJSw2VmoLf70wrPHPVBeEip8eCsn4WD9ISCy7-cjEYk2k1Nf7QlGCoJSs-9PqxMkbcyrH-hF8nTX2cyewsOLN89V0Q1ra-I7DX8-53',
  },
]

export default function CategoryStack() {
  const headRef = useReveal()
  const cardRefs = useRef([])
  const overlayRefs = useRef([])

  useEffect(() => {
    let rafId

    function updateStack() {
      const cards = cardRefs.current
      cards.forEach((card, i) => {
        const next = cards[i + 1]
        const overlay = overlayRefs.current[i]
        if (!card || !next || !overlay) return
        const curRect = card.getBoundingClientRect()
        const nextRect = next.getBoundingClientRect()
        let progress = 0
        if (nextRect.top < curRect.bottom) {
          progress = Math.min(Math.max((curRect.bottom - nextRect.top) / curRect.height, 0), 1)
        }
        overlay.style.opacity = progress
      })
      rafId = requestAnimationFrame(updateStack)
    }

    rafId = requestAnimationFrame(updateStack)
    return () => cancelAnimationFrame(rafId)
  }, [])

  return (
    <section id="kategori">
      <div className="section-head reveal" ref={headRef}>
        <h2>Kategori</h2>
        <p>Tiga cara kami menangkap jiwa jalanan — geser ke bawah untuk melihat tiap sesi bertumpuk.</p>
      </div>
      <div className="stack">
        {CATEGORIES.map((cat, i) => (
          <div
            key={cat.title}
            className="stack-card"
            style={{ zIndex: i + 1 }}
            ref={(el) => (cardRefs.current[i] = el)}
          >
            <span className="num">{cat.num}</span>
            <div className="stack-inner">
              <div className="stack-text">
                <span className="stack-tag">{cat.tag}</span>
                <h3>{cat.title}</h3>
                <p>{cat.desc}</p>
              </div>
              <div className="stack-img">
                <img
                  alt={`Sesi foto ${cat.title} BocahShoot di ${cat.tag}`}
                  src={cat.img}
                  width={800}
                  height={600}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
            <div
              className="stack-overlay"
              ref={(el) => (overlayRefs.current[i] = el)}
            ></div>
          </div>
        ))}
      </div>
    </section>
  )
}
