import { useRef } from 'react'
import { motion, MotionConfig, useInView, useReducedMotion } from 'motion/react'
import DottedMap from 'dotted-map'

const EASE = [0.22, 1, 0.36, 1]

// Built once. `currentColor` lets CSS (text-foreground) control the dot color per theme.
const MAP_SVG = new DottedMap({ height: 100, grid: 'diagonal' })
  .getSVG({
    radius: 0.22,
    color: 'currentColor',
    shape: 'circle',
    backgroundColor: 'transparent',
  })
  .replace('<svg', '<svg preserveAspectRatio="none"')

const HUB = { country: 'India', city: 'Pune', lat: 18.5204, lng: 73.8567 }

const MARKETS = [
  { country: 'United States', city: 'New York', lat: 40.7128, lng: -74.006 },
  { country: 'United Kingdom', city: 'London', lat: 51.5074, lng: -0.1278 },
  { country: 'UAE', city: 'Dubai', lat: 25.2048, lng: 55.2708 },
  { country: 'Philippines', city: 'Manila', lat: 14.6042, lng: 120.9822 },
]

const W = 800
const H = 400

const project = ({ lat, lng }) => ({
  x: (lng + 180) * (W / 360),
  y: (90 - lat) * (H / 180),
})

function arc(a, b) {
  const mx = (a.x + b.x) / 2
  const my = (a.y + b.y) / 2
  const lift = Math.min(Math.hypot(b.x - a.x, b.y - a.y) * 0.3, 90)
  return `M ${a.x} ${a.y} Q ${mx} ${my - lift} ${b.x} ${b.y}`
}

function Route({ d, index, seen, live, reduce }) {
  return (
    <>
      <motion.path
        d={d}
        fill="none"
        strokeWidth="1.25"
        strokeLinecap="round"
        className="stroke-primary/50"
        initial={{ pathLength: 0 }}
        animate={seen ? { pathLength: 1 } : undefined}
        transition={{ duration: 1.6, ease: EASE, delay: 0.4 + index * 0.35 }}
      />
      {live && !reduce && (
        <motion.path
          d={d}
          fill="none"
          strokeWidth="2.25"
          strokeLinecap="round"
          className="stroke-primary"
          initial={{ pathLength: 0.12, pathOffset: 0, opacity: 0 }}
          animate={{ pathOffset: [0, 0.88], opacity: [0, 1, 1, 0] }}
          transition={{
            duration: 2.4,
            ease: 'easeInOut',
            times: [0, 0.1, 0.8, 1],
            repeat: Infinity,
            repeatDelay: 1.6,
            delay: 2.2 + index * 0.5,
          }}
        />
      )}
    </>
  )
}

function Pin({ point, seen, delay, hub, live, reduce }) {
  const pulse = {
    transformBox: 'fill-box',
    transformOrigin: 'center',
  }

  return (
    <g>
      {hub && live && !reduce && (
        <motion.circle
          cx={point.x}
          cy={point.y}
          r="3"
          className="fill-primary"
          style={pulse}
          animate={{ scale: [1, 4], opacity: [0.5, 0] }}
          transition={{ duration: 2.2, ease: 'easeOut', repeat: Infinity }}
        />
      )}
      <motion.circle
        cx={point.x}
        cy={point.y}
        r={hub ? 4 : 3}
        className="fill-primary"
        style={pulse}
        initial={{ scale: 0, opacity: 0 }}
        animate={seen ? { scale: 1, opacity: 1 } : undefined}
        transition={{ type: 'spring', stiffness: 260, damping: 18, delay }}
      />
    </g>
  )
}

function Label({ point, text, seen, delay, hub }) {
  return (
    <motion.span
      className={`pointer-events-none absolute -translate-x-1/2 rounded-md border px-2 py-0.5 text-[10px] font-medium whitespace-nowrap shadow-soft sm:text-xs ${
        hub
          ? 'border-primary bg-primary text-primary-foreground'
          : 'border-border bg-background text-foreground'
      } ${hub ? 'translate-y-3' : 'translate-y-[-165%]'}`}
      style={{ left: `${(point.x / W) * 100}%`, top: `${(point.y / H) * 100}%` }}
      initial={{ opacity: 0 }}
      animate={seen ? { opacity: 1 } : undefined}
      transition={{ duration: 0.5, delay }}
    >
      {text}
    </motion.span>
  )
}

export function WorldMap({ hub = HUB, markets = MARKETS }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const seen = useInView(ref, { once: true, amount: 0.3 })
  const live = useInView(ref, { margin: '100px' })

  const hubPoint = project(hub)
  const targets = markets.map((m) => ({ ...m, point: project(m) }))

  return (
    <div
      ref={ref}
      role="img"
      aria-label={`Map showing outbound campaigns from ${hub.country} to ${markets
        .map((m) => m.country)
        .join(', ')}`}
      className="relative mx-auto aspect-2/1 w-full max-w-6xl"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 mask-[linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent)] text-foreground/25 [&>svg]:size-full"
        dangerouslySetInnerHTML={{ __html: MAP_SVG }}
      />

      <svg
        aria-hidden="true"
        viewBox={`0 0 ${W} ${H}`}
        className="absolute inset-0 size-full"
      >
        {targets.map((t, i) => (
          <Route
            key={t.country}
            d={arc(hubPoint, t.point)}
            index={i}
            seen={seen}
            live={live}
            reduce={reduce}
          />
        ))}
        <Pin point={hubPoint} seen={seen} delay={0.2} hub live={live} reduce={reduce} />
        {targets.map((t, i) => (
          <Pin
            key={t.country}
            point={t.point}
            seen={seen}
            delay={0.9 + i * 0.35}
            live={live}
            reduce={reduce}
          />
        ))}
      </svg>

      <Label point={hubPoint} text={hub.country} seen={seen} delay={0.3} hub />
      {targets.map((t, i) => (
        <Label
          key={t.country}
          point={t.point}
          text={t.country}
          seen={seen}
          delay={1 + i * 0.35}
        />
      ))}
    </div>
  )
}

export function Section_7() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="markets" className="section-padding overflow-hidden">
        <div className="content-container grid gap-12 lg:gap-16">
          <motion.div
            className="mx-auto grid max-w-2xl gap-4 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <h2 className="text-[clamp(1.875rem,4vw,3rem)] leading-[1.1] font-medium tracking-tight text-balance">
              Outbound that reaches buyers in 5 markets
            </h2>
            <p className="text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
              We run campaigns from India into North America, Europe, the Middle East and
              Asia-Pacific, with local-hours sending and market-specific messaging.
            </p>
          </motion.div>

          <WorldMap />

          {/* <ul className="mx-auto flex flex-wrap justify-center gap-2.5">
            {[HUB, ...MARKETS].map((m, i) => (
              <li
                key={m.country}
                className={`rounded-md border px-3.5 py-1.5 text-sm font-medium ${
                  i === 0
                    ? 'border-primary bg-primary-soft text-primary'
                    : 'border-border bg-surface text-foreground'
                }`}
              >
                {m.country}
              </li>
            ))}
          </ul> */}
        </div>
      </section>
    </MotionConfig>
  )
}
