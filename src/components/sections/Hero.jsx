import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react'

const VIDEO_SRC = '/home/hero-2.mp4'
const POSTER = '/home/hero-banner.webp'

const HEADLINE = 'Stop chasing opens. Start filling calendars.'
const COPY =
  'We run the campaigns that fill your calendar with qualified conversations, from first list to booked meeting.'

const headlineBase = 'max-w-[26ch] leading-[1.02] font-medium tracking-tight text-balance'

function useMediaQuery(query) {
  const subscribe = useCallback(
    (onChange) => {
      const media = window.matchMedia(query)
      media.addEventListener('change', onChange)
      return () => media.removeEventListener('change', onChange)
    },
    [query],
  )
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  )
}

function useVideoToggle(autoPlay) {
  const ref = useRef(null)
  const [playing, setPlaying] = useState(autoPlay)
  const userPaused = useRef(!autoPlay)

  const toggle = useCallback(() => {
    const video = ref.current
    if (!video) return
    if (video.paused) {
      userPaused.current = false
      video.play().catch(() => {})
    } else {
      userPaused.current = true
      video.pause()
    }
  }, [])

  useEffect(() => {
    const video = ref.current
    if (!video) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        if (!userPaused.current) video.play().catch(() => {})
      } else {
        video.pause()
      }
    })
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  const events = useMemo(
    () => ({ onPlay: () => setPlaying(true), onPause: () => setPlaying(false) }),
    [],
  )

  return { ref, playing, toggle, events }
}

function useScrollProgressFallback(sectionRef) {
  useEffect(() => {
    if (typeof CSS !== 'undefined' && CSS.supports('animation-timeline: scroll()')) return
    const el = sectionRef.current
    if (!el) return

    let raf = 0
    const update = () => {
      raf = 0
      const range = el.offsetHeight - window.innerHeight
      const p =
        range > 0 ? Math.min(1, Math.max(0, -el.getBoundingClientRect().top / range)) : 0
      el.style.setProperty('--p', p.toFixed(4))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [sectionRef])
}

function PlayToggle({ playing, onToggle, className = '' }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={playing ? 'Pause video' : 'Play video'}
      className={`absolute z-30 inline-flex size-11 items-center justify-center rounded-full bg-black/50 text-white transition-colors duration-200 hover:bg-black/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none ${className}`}
    >
      <svg
        width="14"
        height="16"
        viewBox="0 0 14 16"
        fill="currentColor"
        aria-hidden="true"
      >
        {playing ? (
          <>
            <rect x="1" y="0" width="4" height="16" rx="1" />
            <rect x="9" y="0" width="4" height="16" rx="1" />
          </>
        ) : (
          <path d="M2 1.2v13.6a.6.6 0 0 0 .92.5l10.2-6.8a.6.6 0 0 0 0-1L2.92.7A.6.6 0 0 0 2 1.2Z" />
        )}
      </svg>
    </button>
  )
}

function HeroCopy({ onVideo }) {
  return (
    <div className="grid max-w-[50ch] gap-5">
      <p
        className={`text-base leading-relaxed md:text-lg ${
          onVideo ? 'text-white/85' : 'text-muted-foreground'
        }`}
      >
        {COPY}
      </p>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <a href="#contact" className="btn btn-primary">
          Book a call
        </a>
        <a href="#work" className="text-[15px] font-medium underline underline-offset-4">
          See our work
        </a>
      </div>
    </div>
  )
}

function StaticHero({ reduced }) {
  const { ref, playing, toggle, events } = useVideoToggle(!reduced)

  return (
    <section id="hero-section" className="content-container section-padding">
      <h1 className={`${headlineBase} text-[clamp(30px,9vw,48px)]`}>{HEADLINE}</h1>

      <div className="relative mt-8 aspect-video overflow-hidden rounded-md bg-black">
        <video
          ref={ref}
          {...events}
          className="absolute inset-0 h-full w-full object-cover"
          src={VIDEO_SRC}
          poster={POSTER}
          autoPlay={!reduced}
          loop
          muted
          playsInline
          preload={reduced ? 'metadata' : 'auto'}
        />
        <PlayToggle
          playing={playing}
          onToggle={toggle}
          className="right-3 bottom-3 sm:right-5 sm:bottom-5"
        />
      </div>

      <div className="mt-6">
        <HeroCopy />
      </div>
    </section>
  )
}

function PinnedHero() {
  const sectionRef = useRef(null)
  const { ref, playing, toggle, events } = useVideoToggle(true)

  useScrollProgressFallback(sectionRef)

  return (
    <section
      id="hero-pinned"
      ref={sectionRef}
      className="hero-pinned relative h-[160svh]"
    >
      <div className="sticky top-0 h-svh overflow-hidden">
        <div className="content-container h-full">
          <div className="relative h-full">
            <div className="hero-head absolute inset-x-0 top-[max(2rem,6svh)] z-20 will-change-[transform,opacity]">
              <h1 className={`${headlineBase} text-[min(4vw,7svh,3.75rem)]`}>
                {HEADLINE}
              </h1>
            </div>
          </div>
        </div>

        <div className="hero-frame absolute inset-0 z-10 overflow-hidden bg-black will-change-[clip-path]">
          <video
            ref={ref}
            {...events}
            className="hero-video pointer-events-none absolute inset-0 h-full w-full transform-gpu object-cover will-change-transform"
            src={VIDEO_SRC}
            poster={POSTER}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
          />

          <div className="absolute inset-0 bg-black/15" />
          <div className="hero-shade absolute inset-0 bg-linear-to-t from-black/85 via-black/35 to-black/10" />

          <div className="hero-content absolute inset-x-0 bottom-0 grid gap-4 px-(--pad) pb-[calc(var(--gap)+var(--pad)+0.75rem)] text-white will-change-[transform,opacity]">
            <p
              aria-hidden="true"
              className={`${headlineBase} text-[clamp(28px,4vw,60px)]`}
            >
              {HEADLINE}
            </p>
            <HeroCopy onVideo />
          </div>
        </div>

        <PlayToggle playing={playing} onToggle={toggle} className="hero-play" />
      </div>
    </section>
  )
}

export function Hero() {
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')
  const isWide = useMediaQuery('(min-width: 640px)')

  if (reduced || !isWide) return <StaticHero reduced={reduced} />
  return <PinnedHero />
}
