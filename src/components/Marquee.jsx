import { useEffect, useRef } from 'react'

const ITEMS = ['SUNMORI', 'ROLLING CITY', 'SESI SIRKUIT', 'NIGHT RIDE']

export default function Marquee() {
  const trackRef = useRef(null)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    let lastScrollY = window.scrollY
    let velocity = 0
    let pos = 0
    let rafId

    function animate() {
      const currentY = window.scrollY
      const delta = currentY - lastScrollY
      lastScrollY = currentY
      velocity += (delta - velocity) * 0.15
      const speed = 1.1 + Math.min(Math.abs(velocity) * 0.8, 8)
      pos -= speed
      const trackWidth = track.scrollWidth / 2
      if (Math.abs(pos) >= trackWidth) pos = 0
      track.style.transform = `translateX(${pos}px)`
      rafId = requestAnimationFrame(animate)
    }

    rafId = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(rafId)
  }, [])

  // digandakan 2x supaya loop-nya mulus (translateX direset di setengah lebar)
  const doubled = [...ITEMS, ...ITEMS]

  return (
    <div className="marquee-wrap">
      <div className="marquee-track" ref={trackRef}>
        {doubled.map((label, i) => (
          <span key={i} className={i % 2 === 0 ? 'solid' : ''}>
            {label}
            <span className="dot"> ● </span>
          </span>
        ))}
      </div>
    </div>
  )
}
