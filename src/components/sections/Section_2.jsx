import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react'
import {
  motion,
  useMotionTemplate,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import useReducedMotion from '@/hooks/useReducedMotion'

const VIDEO_SRC = '/home/hero.mp4'
// A still frame of the video. Shows instantly while the video loads and helps LCP.
const POSTER = '/public/home/stripped_compressed_Pink-Themed Operations Command Center.png' // e.g. '/home/hero-poster.jpg'

const HEADLINE = 'Stop chasing opens. Start filling calendars.'
const COPY =
  'We run the campaigns that fill your calendar with qualified conversations, from first list to booked meeting.'

const headlineBase = 'max-w-[26ch] leading-[1.02] font-medium tracking-tight text-balance'

const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)

/* ------------------------------------------------------------------ */
/* Hooks                                                               */
/* ------------------------------------------------------------------ */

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

/**
 * Play/pause state for a video, plus:
 * - pauses while the video is off screen (saves battery and CPU on long pages)
 * - resumes on return, unless the person paused it themselves
 */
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
    () => ({
      onPlay: () => setPlaying(true),
      onPause: () => setPlaying(false),
    }),
    [],
  )

  return { ref, playing, toggle, events }
}

/* ------------------------------------------------------------------ */
/* Pieces                                                              */
/* ------------------------------------------------------------------ */

function PlayToggle({ playing, onToggle, style, className = '' }) {
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      style={style}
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
    </motion.button>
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

/* ------------------------------------------------------------------ */
/* Mobile and reduced motion: headline, 16:9 video, copy               */
/* ------------------------------------------------------------------ */

function StaticHero({ reduced }) {
  const { ref, playing, toggle, events } = useVideoToggle(!reduced)

  return (
    <section id="hero-section" className="content-container section-padding">
      <h1 className={`${headlineBase} text-[clamp(30px,9vw,48px)]`}>{HEADLINE}</h1>

      <div className="relative mt-8 aspect-video overflow-hidden rounded-[0.8rem] bg-black">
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

/* ------------------------------------------------------------------ */
/* Desktop and tablet: pinned, the video opens into a framed screen    */
/* ------------------------------------------------------------------ */

function PinnedHero() {
  const sectionRef = useRef(null)
  const { ref, playing, toggle, events } = useVideoToggle(true)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  const progress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    mass: 0.25,
    restDelta: 0.0005,
  })

  // 1 = small window under the headline, 0 = near full-screen frame
  const open = useTransform(progress, [0, 0.3], [1, 0], { ease: easeInOutCubic })

  const clipPath = useMotionTemplate`inset(
    calc(var(--gap) + ${open} * (var(--top) - var(--gap)))
    calc(var(--gap-x) + ${open} * (var(--side) - var(--gap-x)))
    calc(var(--gap) + ${open} * (var(--bot) - var(--gap)))
    calc(var(--gap-x) + ${open} * (var(--side) - var(--gap-x)))
    round var(--r)
  )`

  // The play button rides the bottom-right corner of the window as it grows
  const btnRight = useMotionTemplate`calc(var(--gap-x) + ${open} * (var(--side) - var(--gap-x)) + var(--pad))`
  const btnBottom = useMotionTemplate`calc(var(--gap) + ${open} * (var(--bot) - var(--gap)) + var(--pad))`

  const videoScale = useTransform(progress, [0, 0.35], [1.2, 1])
  const shade = useTransform(progress, [0.12, 0.4], [0, 1])

  const headY = useTransform(progress, [0, 0.2], ['0svh', '-24svh'])
  const headOpacity = useTransform(progress, [0, 0.14], [1, 0])

  const contentOpacity = useTransform(progress, [0.26, 0.44], [0, 1])
  const contentY = useTransform(progress, [0.26, 0.44], [32, 0])

  // --gap / --gap-x: space around the finished frame (top and bottom / left and right)
  // --top / --bot / --side: where the small starting window sits
  const vars =
    '[--gap:16px] [--gap-x:16px] [--r:0.8rem] [--top:28svh] [--bot:4svh] [--side:4vw] [--pad:2.5rem] lg:[--pad:3.5rem]'

  return (
    <section id="hero-section" ref={sectionRef} className="relative h-[160svh]">
      <div className={`sticky top-0  h-svh overflow-hidden ${vars}`}>
        <div className="content-container h-full ">
          <div className="relative h-full">
            <motion.div
              style={{ y: headY, opacity: headOpacity }}
              className="absolute inset-x-0 top-[max(2rem,6svh)] z-20 will-change-[transform,opacity]"
            >
              <h1 className={`${headlineBase} text-[min(4vw,7svh,3.75rem)]`}>
                {HEADLINE}
              </h1>
            </motion.div>
          </div>
        </div>

        <motion.div
          style={{ clipPath }}
          className="absolute inset-0 z-10 overflow-hidden bg-black will-change-[clip-path]"
        >
          <motion.video
            ref={ref}
            {...events}
            style={{ scale: videoScale }}
            className="pointer-events-none absolute inset-0 h-full w-full transform-gpu object-cover will-change-transform"
            src={VIDEO_SRC}
            poster={POSTER}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
          />

          <div className="absolute inset-0 bg-black/15" />
          <motion.div
            style={{ opacity: shade }}
            className="absolute inset-0 bg-linear-to-t from-black/85 via-black/35 to-black/10"
          />

          {/* Swaps in as the headline above fades out. Hidden from screen readers: the h1 already says it. */}
          <motion.div
            style={{ opacity: contentOpacity, y: contentY }}
            className="absolute inset-x-0 bottom-0 grid gap-4 px-(--pad) pb-[calc(var(--gap)+var(--pad)+3.75rem)] text-white will-change-[transform,opacity]"
          >
            <p
              aria-hidden="true"
              className={`${headlineBase} text-[clamp(28px,4vw,60px)]`}
            >
              {HEADLINE}
            </p>
            <HeroCopy onVideo />
          </motion.div>
        </motion.div>

        <PlayToggle
          playing={playing}
          onToggle={toggle}
          style={{ right: btnRight, bottom: btnBottom }}
        />
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */

export function Section_2() {
  const reduced = useReducedMotion()
  const isWide = useMediaQuery('(min-width: 640px)')

  if (reduced || !isWide) return <StaticHero reduced={reduced} />
  return <PinnedHero />
}
// export function Section_2() {
//   return (
//     <div className="content-container flex h-90 items-center justify-center rounded-2xl border border-border bg-green-200">
//       Section_2
//     </div>
//   )
// }
