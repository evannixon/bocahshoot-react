import { useEffect, useRef } from 'react'

/**
 * Hook untuk animasi "reveal" saat elemen masuk viewport.
 * Pasang ref-nya ke elemen yang ingin dianimasikan, lalu tambahkan
 * className "reveal" pada elemen tersebut.
 */
export default function useReveal() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in')
          }
        })
      },
      { threshold: 0.15 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return ref
}
