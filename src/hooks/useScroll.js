// import { useEffect, useEffectEvent } from 'react'
// import useReducedMotion from './useReducedMotion'

// export const clamp = (v) => Math.min(1, Math.max(0, v))
// export const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)

// export default function useScroll(ref, onFrame) {
//   const reduced = useReducedMotion()
//   const frameHandler = useEffectEvent(onFrame)

//   useEffect(() => {
//     const element = ref.current
//     if (reduced || !element) return

//     let frame = 0
//     const run = () => {
//       frame = 0
//       frameHandler(element, window.innerHeight)
//     }
//     const queue = () => {
//       if (!frame) frame = requestAnimationFrame(run)
//     }

//     run()
//     window.addEventListener('scroll', queue, { passive: true })
//     window.addEventListener('resize', queue, { passive: true })
//     const observer = new ResizeObserver(queue)
//     observer.observe(element)

//     return () => {
//       cancelAnimationFrame(frame)
//       window.removeEventListener('scroll', queue)
//       window.removeEventListener('resize', queue)
//       observer.disconnect()
//     }
//   }, [ref, reduced])
// }
import { useEffect, useEffectEvent } from 'react'
import useReducedMotion from './useReducedMotion'

export const clamp = (v) => Math.min(1, Math.max(0, v))
export const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)

/** Calls onFrame(element, viewportHeight) on scroll and resize, at most once per frame. */
export default function useScroll(ref, onFrame) {
  const reduced = useReducedMotion()
  const frameHandler = useEffectEvent(onFrame)

  useEffect(() => {
    const element = ref.current
    if (reduced || !element) return
    let frame = 0
    const run = () => {
      frame = 0
      frameHandler(element, window.innerHeight)
    }
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(run)
    }
    run()
    window.addEventListener('scroll', queue, { passive: true })
    const observer = new ResizeObserver(queue)
    observer.observe(document.body)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', queue)
      observer.disconnect()
    }
  }, [ref, reduced])
}
