import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { useEffect } from 'react'
import { useLocation } from 'react-router'

export function LenisScroll() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.1,
      smoothWheel: true,
      anchors: true,
    })
    window.lenis = lenis
    return () => {
      lenis.destroy()
      delete window.lenis
    }
  }, [])

  // New page: go to the hash target, or to the top
  useEffect(() => {
    const lenis = window.lenis
    if (hash) {
      const target = document.querySelector(hash)
      if (!target) return
      if (lenis) lenis.scrollTo(target, { immediate: true })
      else target.scrollIntoView()
      return
    }
    if (lenis) lenis.scrollTo(0, { immediate: true })
    else window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}
