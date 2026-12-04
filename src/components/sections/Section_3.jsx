import { Reveal } from '@/components/ui/reveal'

const images = {
  main: {
    src: '/home/anthony-rosset-5r5554u-mho-unsplash.webp',
    alt: 'Our team reviewing campaign results together',
  },
  one: {
    src: '/home/videodeck-co-ewbixs2xh5s-unsplash.webp',
    alt: 'A campaign dashboard showing replies and booked meetings',
  },
  two: {
    src: '/home/videodeck-co-4s-0zzkmmga-unsplash.webp',
    alt: 'An email sequence being written and reviewed',
  },
}

const steps = [
  {
    name: 'Audience',
    when: 'Week 1',
    text: 'We define your ideal customer profile, build the account and contact list, and verify every email. We also set up sending domains, inboxes, SPF, DKIM and DMARC so your mail lands in the inbox, not spam.',
    output: 'Verified prospect list + warmed inboxes',
  },
  {
    name: 'Messaging',
    when: 'Week 2',
    text: 'We write cold email and LinkedIn sequences plus a focused landing page around one clear offer. Two angles run side by side so data, not opinion, decides which one scales.',
    output: 'Multi-step sequences + landing page',
  },
  {
    name: 'Launch',
    when: 'Week 3',
    text: 'Campaigns go out in small batches. We watch deliverability, bounce rate and replies daily, route positive replies to your sales team fast, and fix issues before they cost you reputation.',
    output: 'Live campaigns + reply handling',
  },
  {
    name: 'Reporting',
    when: 'Every week',
    text: 'One short note: emails sent, reply rate, meetings booked, what we changed and what we test next. You can tie every number back to pipeline.',
    output: 'Weekly report + next-step plan',
  },
]

// Replace with your real numbers.
const stats = [
  { value: '4–8%', label: 'Typical positive reply rate' },
  { value: '20+', label: 'Qualified meetings per month' },
  { value: '21 days', label: 'From kickoff to first meeting' },
]

// Replace with a real client quote before launch.
const quote = {
  text: 'We stopped guessing where our next deals would come from. Within the first month we had qualified meetings on the calendar, and our sales team finally had a predictable pipeline.',
  name: 'Client name',
  role: 'Head of Sales, Company',
}

const radius = 'rounded-[0.5rem]'

function Photo({ src, alt, className = '' }) {
  return (
    <div className={`isolate overflow-hidden bg-surface ${radius} ${className}`}>
      <Reveal effect="zoom" className="size-full">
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

export function Section_3() {
  return (
    <section id="process" className="content-container section-padding">
      <div className="grid gap-10 md:grid-cols-2 md:gap-12 lg:gap-16">
        <div
          className={`aspect-4/3 overflow-hidden bg-surface ${radius} md:sticky md:top-24 md:aspect-auto md:h-[calc(100svh-7rem)] md:self-start`}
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
            <Reveal
              as="p"
              className="text-sm font-medium tracking-wide text-primary uppercase"
            >
              Our process
            </Reveal>
            <Reveal
              as="h2"
              className="text-balance; text-[clamp(1.875rem,4vw,3rem)] leading-[1.1] font-medium tracking-tight"
            >
              Every campaign starts with the list
            </Reveal>
            <p className="text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
              Most outbound fails because of the data and the setup, not the copy. We
              build the right audience first, write second and send last. Every week you
              see replies and booked meetings, not only opens and clicks.
            </p>
          </div>

          <dl className="grid grid-cols-3 gap-4 border-b border-border pb-8">
            {stats.map(({ value, label }) => (
              <div key={label} className="grid content-start gap-2">
                <dt className="text-[clamp(1.75rem,3vw,2.5rem)] leading-none font-medium tracking-tight">
                  {value}
                </dt>
                <dd className="text-sm leading-relaxed text-muted-foreground">{label}</dd>
              </div>
            ))}
          </dl>
          <div>
            <img src="/home/stats-banner.png" alt="" />
          </div>
          <ol className="divide-y divide-border border-y border-border">
            {steps.map(({ name, when, text, output }) => (
              <li key={name} className="grid gap-x-5 gap-y-2 py-6 lg:grid-cols-[1fr_2fr]">
                <div className="grid content-start gap-1">
                  <h3 className="text-base font-medium tracking-tight sm:text-lg">
                    {name}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{when}</p>
                </div>
                <div className="grid gap-3">
                  <p>{text}</p>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    <span className="font-medium text-foreground">You get: </span>
                    {output}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="grid grid-cols-2 items-end gap-3 sm:gap-4">
            <Photo {...images.one} className="aspect-4/5" />
            <Photo {...images.two} className="aspect-square" />
          </div>

          <figure className="grid gap-4">
            <blockquote className="text-[clamp(1.375rem,2.4vw,2rem)] leading-snug font-medium tracking-tight text-balance">
              “{quote.text}”
            </blockquote>
            <figcaption className="text-sm leading-relaxed text-muted-foreground">
              {quote.name}, {quote.role}
            </figcaption>
            <a href="#contact" className="btn btn-primary mt-4 justify-self-start">
              Book a strategy call
            </a>
          </figure>
        </div>
      </div>
    </section>
  )
}
