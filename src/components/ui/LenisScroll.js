import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { useEffect } from 'react'
import { useLocation } from 'react-router'

export function LenisScroll() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const lenis = new Lenis({
      autoRaf: true, // Lenis runs its own requestAnimationFrame loop
      lerp: 0.1, // lower = smoother/slower (0.05–0.15 is the sweet spot)
      smoothWheel: true,
      anchors: true, // <a href="#id"> scrolls smoothly
    })

    window.lenis = lenis // optional: lets any component call window.lenis.stop()/start()
    return () => {
      lenis.destroy()
      delete window.lenis
    }
  }, [])

  // New page → start at the top (hash links are handled by `anchors`)
  useEffect(() => {
    if (hash) return
    if (window.lenis) window.lenis.scrollTo(0, { immediate: true })
    else window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}
