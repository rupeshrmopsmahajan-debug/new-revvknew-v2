import { ArrowUpRight } from 'lucide-react'

const FILLET =
  'absolute size-7 bg-[radial-gradient(circle_at_top_left,transparent_27.5px,var(--background)_28px)]'

const PROJECTS = [
  {
    title: 'SaaS Pipeline Acceleration',
    description:
      'A BANT lead generation program that gave a growing SaaS team a steady flow of sales-ready conversations.',
    image: '/home/cabri-caldwell-iv-n0ovjgcs-unsplash.webp',
    badge: 'Technology',
    tags: ['BANT Lead Gen', 'SQL Generation'],
  },
  {
    title: 'FinTech Executive Reach',
    description:
      'Booked meetings with senior decision-makers at target accounts through account-based outreach.',
    image: '/home/austin-distel-mpn7xjkq-ns-unsplash.webp',
    badge: 'FinTech',
    tags: ['Executive Appointments', 'ABM'],
  },
  {
    title: 'Healthcare Webinar Series',
    description:
      'A webinar program that filled every session with the right audience and followed up on each lead.',
    image: '/home/carlos-gil-nujx4f9s-mo-unsplash.webp',
    badge: 'Life Sciences',
    tags: ['Webinar Acceleration', 'Email Marketing'],
  },
]

function ProjectCard({ title, description, image, badge, tags }) {
  return (
    <a href="#client-success-stories" className="group flex flex-col rounded-md">
      <div className="relative">
        <div className="relative aspect-4/3 overflow-hidden rounded-md border bg-surface">
          <img
            src={image}
            alt="banner"
            width={800}
            height={600}
            loading="lazy"
            decoding="async"
            sizes="(min-width: 768px) 33vw, 100vw"
            className="absolute inset-0 size-full object-cover grayscale transition-[filter,scale] duration-500 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
          <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-center pt-4">
            <span className="rounded-md border border-white/40 bg-black/40 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
              {badge}
            </span>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="absolute right-0 bottom-0 size-20 rounded-tl-[3rem] bg-background"
        />
        <div aria-hidden="true" className={`${FILLET} right-0 bottom-20`} />
        <div aria-hidden="true" className={`${FILLET} right-20 bottom-0`} />

        <span
          aria-hidden="true"
          className="absolute right-0 bottom-0 flex size-16 items-center justify-center rounded-full border bg-surface text-foreground transition-[background-color,border-color,color,scale] duration-300 group-hover:scale-105 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        >
          <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none" />
        </span>
      </div>

      <h3 className="mt-5 text-xl font-medium tracking-tight">{title}</h3>
      <p className="mt-2 leading-relaxed text-muted-foreground">{description}</p>

      <ul className="mt-4 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <li
            key={tag}
            className="rounded-md border bg-surface px-2.5 py-1 text-[10px] font-semibold tracking-wider text-muted-foreground uppercase"
          >
            {tag}
          </li>
        ))}
      </ul>
    </a>
  )
}

export function Section_2() {
  return (
    <section id="work" className="content-container section-padding">
      <div className="mb-10 lg:mb-14">
        <h2 className="max-w-[26ch] text-[clamp(30px,4vw,60px)] leading-[1.02] font-medium tracking-tight text-balance">
          Featured Expertise. Proven Results.
        </h2>
        <p className="mt-4 max-w-[50ch] text-base leading-relaxed text-muted-foreground md:text-lg">
          Every engagement begins with deep discovery and ends with measurable business
          impact.
        </p>
      </div>

      <div className="grid gap-x-5 gap-y-12 md:grid-cols-3 lg:gap-x-8">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </section>
  )
}
