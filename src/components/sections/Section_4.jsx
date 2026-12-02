import { Reveal } from '@/lib/reveal'

const images = {
  main: {
    src: '/public/home/cabri-caldwell-Iv-n0OVJgCs-unsplash.jpg',
    alt: 'Our team reviewing campaign results together',
  },
  one: {
    src: '/public/home/stripped_compressed_Pink Workspace Collaboration.png',
    alt: 'A campaign dashboard showing replies and booked meetings',
  },
  two: {
    src: '/public/home/stripped_compressed_Modern Magenta Café Interior.png',
    alt: 'An email sequence being written and reviewed',
  },
}

const steps = [
  {
    name: 'Audience',
    when: 'Week 1',
    text: 'We define the buyers, build and verify the list, and set up domains and inboxes so your mail reaches the inbox.',
  },
  {
    name: 'Messaging',
    when: 'Week 2',
    text: 'Sequences and landing pages written around one offer, with two angles tested before we scale either.',
  },
  {
    name: 'Launch',
    when: 'Week 3',
    text: 'Campaigns go out in small batches. We check deliverability and replies every day and fix problems early.',
  },
  {
    name: 'Reporting',
    when: 'Every week',
    text: 'One short note: replies, meetings booked, what we changed and what we do next.',
  },
]

const quote = {
  text: 'Quote from a client about the meetings and pipeline you built for them.',
  name: 'Client name',
  role: 'Role, Company',
}

const radius = 'rounded-[0.8rem]'

// const motionOff =
//   'motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:[clip-path:none] motion-reduce:transition-none'

// const effects = {
//   rise: `translate-y-8 opacity-0 transition-[opacity,translate] duration-[900ms] ease-[cubic-bezier(0.2,0.7,0.1,1)] data-shown:translate-y-0 data-shown:opacity-100 ${motionOff}`,
//   aperture: `[clip-path:inset(34%_32%)] transition-[clip-path] duration-1000 ease-[cubic-bezier(0.2,0.7,0.1,1)] data-shown:[clip-path:inset(0)] ${motionOff}`,
// }

function Photo({ src, alt, className = '' }) {
  return (
    <div className={`overflow-hidden ${radius} ${className}`}>
      <Reveal effect="aperture" className="size-full">
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="size-full object-cover"
        />
      </Reveal>
    </div>
  )
}

export function Section_4() {
  return (
    <section id="process" className="content-container section-padding">
      <div className="grid gap-10 md:grid-cols-2 md:gap-12 lg:gap-16">
        <div
          className={`aspect-4/3 overflow-hidden bg-muted ${radius} md:sticky md:top-24 md:aspect-auto md:h-[calc(100svh-7rem)] md:self-start`}
        >
          <img
            src={images.main.src}
            alt={images.main.alt}
            loading="lazy"
            decoding="async"
            className="size-full object-cover"
          />
        </div>

        <div className="grid content-start gap-12 md:gap-14">
          <div className="grid gap-5">
            <Reveal as="h2" className="heading-xl">
              Every campaign starts with the list
            </Reveal>
            <p className="text-lead">
              We build the audience first, write second and send last. Every week you see
              replies and booked meetings, not only opens and clicks.
            </p>
          </div>

          <ol className="divide-y divide-border border-y border-border">
            {steps.map(({ name, when, text }) => (
              <li
                key={name}
                className="grid gap-x-5 gap-y-1.5 py-5 lg:grid-cols-[1fr_2fr]"
              >
                <div>
                  <h3 className="font-medium">{name}</h3>
                  <p className="text-sm text-muted-foreground">{when}</p>
                </div>
                <p>{text}</p>
              </li>
            ))}
          </ol>

          <div className="grid grid-cols-2 items-end gap-3 sm:gap-4">
            <Photo {...images.one} className="aspect-4/5" />
            <Photo {...images.two} className="aspect-square" />
          </div>

          <figure className="grid gap-3.5">
            <blockquote className="text-[clamp(22px,2.4vw,32px)] leading-snug font-medium tracking-tight">
              “{quote.text}”
            </blockquote>
            <figcaption className="text-sm text-muted-foreground">
              {quote.name}, {quote.role}
            </figcaption>
            <button href="#contact" className="btn btn-primary mt-4 justify-self-start">
              Book a call
            </button>
          </figure>
        </div>
      </div>
    </section>
  )
}
// export function Section_4() {
//   return (
//     <div className="content-container flex h-90 items-center justify-center rounded-2xl border border-border bg-pink-200">
//       Section_4
//     </div>
//   )
// }
