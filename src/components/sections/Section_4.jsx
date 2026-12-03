import { useEffect, useRef } from 'react'
import { MotionConfig, motion, useInView, useReducedMotion } from 'motion/react'
import { CalendarCheck, Globe, Radio, TrendingUp, Users } from 'lucide-react'
import { cn } from '@/lib/cn'

const DATA = {
  title: 'Measurable impact across',
  titleAccent: 'every campaign',
  description:
    'The results our B2B clients see from demand generation programs built around their buyers.',
  metrics: [
    {
      value: 148,
      suffix: 'k+',
      label: 'Qualified leads delivered',
      tag: 'Scale',
      icon: Users,
    },
    {
      value: 99,
      suffix: '%',
      label: 'Campaigns delivered on schedule',
      icon: CalendarCheck,
    },
    {
      value: 6,
      suffix: 'x',
      label: 'Average return on campaign spend',
      icon: TrendingUp,
    },
    { value: 34, suffix: '+', label: 'B2B industries served', icon: Globe },
    { value: 6, suffix: '', label: 'Media properties in our network', icon: Radio },
  ],
}

const EASE = [0.22, 1, 0.36, 1]

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay: 0.08 * i, ease: EASE },
  }),
}

const VARIANTS = {
  featured: {
    card: 'bg-primary text-primary-foreground min-h-80 p-8 sm:p-10 lg:col-span-5 lg:min-h-full',
    value: 'text-6xl sm:text-7xl',
    label: 'max-w-xs text-lg text-primary-foreground/90 sm:text-xl',
    icon: 'size-56 text-primary-foreground opacity-15 sm:size-64',
  },
  default: {
    card: 'bg-surface border border-border min-h-56 p-7 sm:p-8',
    value: 'text-4xl sm:text-5xl',
    label: 'text-base text-muted-foreground sm:text-lg',
    icon: 'size-44 text-primary opacity-10 sm:size-48',
    bar: true,
  },
  dark: {
    card: 'bg-foreground text-background min-h-56 p-7 sm:p-8',
    value: 'text-4xl sm:text-5xl',
    label: 'text-base text-background/75 sm:text-lg',
    icon: 'size-44 text-background opacity-15 sm:size-48',
  },
}

function CountUp({ to, duration = 1.8, suffix = '', start = false, className }) {
  const reduce = useReducedMotion()
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!start || !el) return

    const format = (n) => Math.round(n).toLocaleString() + suffix

    if (reduce) {
      el.textContent = format(to)
      return
    }

    let frame
    let t0 = null

    const step = (t) => {
      if (t0 === null) t0 = t
      const progress = Math.min((t - t0) / (duration * 1000), 1)
      el.textContent = format(to * (1 - Math.pow(1 - progress, 4)))
      if (progress < 1) frame = requestAnimationFrame(step)
    }

    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [start, to, duration, suffix, reduce])

  return (
    <span
      className={cn(
        'block leading-none font-medium tracking-tight tabular-nums',
        className,
      )}
    >
      <span ref={ref} aria-hidden="true">
        0{suffix}
      </span>
      <span className="sr-only">
        {to.toLocaleString()}
        {suffix}
      </span>
    </span>
  )
}

/** Large faded icon behind the card. Transform-only animation, paused when off-screen. */
function BackgroundIcon({ icon: Icon, className, active, index }) {
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute -right-8 -bottom-8 will-change-transform"
      animate={active ? { y: [0, -12, 0], rotate: [0, 6, 0] } : { y: 0, rotate: 0 }}
      transition={
        active
          ? { duration: 6 + index, repeat: Infinity, ease: 'easeInOut' }
          : { duration: 0.4 }
      }
    >
      <Icon
        strokeWidth={1.25}
        className={cn(
          'transition-transform duration-500 ease-out group-hover:scale-110 motion-reduce:transition-none',
          className,
        )}
      />
    </motion.div>
  )
}

function StatCard({ metric, index, variant = 'default', inView, iconActive }) {
  const v = VARIANTS[variant]

  return (
    <motion.article
      custom={index}
      variants={cardVariants}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      className={cn(
        'group relative flex flex-col justify-between overflow-hidden rounded-xl',
        v.card,
      )}
    >
      {metric.icon && (
        <BackgroundIcon
          icon={metric.icon}
          className={v.icon}
          active={iconActive}
          index={index}
        />
      )}

      <div className="relative z-10">
        {metric.tag && variant === 'featured' && (
          <span className="mb-10 inline-block rounded-md bg-primary-foreground/15 px-3.5 py-1 text-xs font-medium tracking-wide uppercase">
            {metric.tag}
          </span>
        )}
        <CountUp
          to={metric.value}
          suffix={metric.suffix}
          start={inView}
          className={v.value}
        />
        {v.bar && <div className="mt-5 h-1.5 w-12 rounded-full bg-primary" />}
      </div>

      <p className={cn('relative z-10 mt-6 leading-snug font-medium', v.label)}>
        {metric.label}
      </p>
    </motion.article>
  )
}

export function Section_4({ data = DATA }) {
  const sectionRef = useRef(null)
  const inView = useInView(sectionRef, { once: true, amount: 'some' })
  const onScreen = useInView(sectionRef, { amount: 'some' })

  const [featured, ...rest] = data.metrics

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={sectionRef}
        className="content-container section-padding overflow-hidden"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.6, ease: EASE }}
          className="mb-12 flex flex-col justify-between gap-6 lg:mb-16 lg:flex-row lg:items-end"
        >
          <h2 className="text-[clamp(1.75rem,3.5vw,2.75rem)] leading-[1.1] font-medium tracking-tight text-balance lg:w-7/12">
            {data.title} <span className="text-primary">{data.titleAccent}</span>
          </h2>
          <p className="border-border text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg lg:w-5/12 lg:border-l lg:pl-8">
            {data.description}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {featured && (
            <StatCard
              metric={featured}
              index={0}
              variant="featured"
              inView={inView}
              iconActive={onScreen}
            />
          )}

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {rest.slice(0, 4).map((metric, i, list) => (
              <StatCard
                key={metric.label}
                metric={metric}
                index={i + 1}
                variant={i === list.length - 1 ? 'dark' : 'default'}
                inView={inView}
                iconActive={onScreen}
              />
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  )
}
