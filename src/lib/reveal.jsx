// import { useEffect, useRef } from 'react'

// const callbacks = new WeakMap()
// let observer

// function observeOnce(target, onShow) {
//   observer ??= new IntersectionObserver(
//     (entries) => {
//       for (const entry of entries) {
//         if (!entry.isIntersecting) continue
//         callbacks.get(entry.target)?.()
//         callbacks.delete(entry.target)
//         observer.unobserve(entry.target)
//       }
//     },
//     { rootMargin: '0px 0px -10% 0px' },
//   )
//   callbacks.set(target, onShow)
//   observer.observe(target)
//   return () => {
//     callbacks.delete(target)
//     observer.unobserve(target)
//   }
// }

// const effects = {
//   rise: ['translate-y-8 opacity-0', 'translate-y-0 opacity-100'],
//   aperture: ['[clip-path:inset(34%_32%)]', '[clip-path:inset(0)]'],
// }

// export function Reveal({ as: Tag = 'div', effect = {}, className = '', children }) {
//   const ref = useRef(null)

//   useEffect(() => {
//     const el = ref.current
//     const target = effect === 'aperture' ? el.parentElement : el
//     return observeOnce(target, () => {
//       el.dataset.shown = ''
//     })
//   }, [effect])

//   return (
//     <Tag ref={ref} className={`${effects[effect]} ${className}`}>
//       {children}
//     </Tag>
//   )
// }
import { useEffect, useRef } from 'react'

/* One shared IntersectionObserver for every Reveal on the page */
const callbacks = new WeakMap()
let observer

function observeOnce(target, onShow) {
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        callbacks.get(entry.target)?.()
        callbacks.delete(entry.target)
        observer.unobserve(entry.target)
      }
    },
    { rootMargin: '0px 0px -10% 0px' },
  )
  callbacks.set(target, onShow)
  observer.observe(target)
  return () => {
    callbacks.delete(target)
    observer.unobserve(target)
  }
}

const motionOff =
  'motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:[clip-path:none] motion-reduce:transition-none'

// Each value is one full class string. The "shown" state comes from the data-shown attribute.
const effects = {
  rise: `translate-y-8 opacity-0 transition-[opacity,translate] duration-[900ms] ease-[cubic-bezier(0.2,0.7,0.1,1)] data-shown:translate-y-0 data-shown:opacity-100 ${motionOff}`,
  aperture: `[clip-path:inset(34%_32%)] transition-[clip-path] duration-1000 ease-[cubic-bezier(0.2,0.7,0.1,1)] data-shown:[clip-path:inset(0)] ${motionOff}`,
}

/**
 * Animates its content the first time it scrolls into view.
 * effect: 'rise' (default) or 'aperture'. Sets a data attribute, so nothing re-renders.
 */
export function Reveal({ as: Tag = 'div', effect = 'rise', className = '', children }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    // Aperture observes the parent: a fully clipped element never reports as visible.
    const target = effect === 'aperture' ? el.parentElement : el
    return observeOnce(target, () => {
      el.dataset.shown = ''
    })
  }, [effect])

  return (
    <Tag ref={ref} className={`${effects[effect]} ${className}`}>
      {children}
    </Tag>
  )
}
