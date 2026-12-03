import { MoveRight } from 'lucide-react'
import { Reveal } from '@/components/ui/reveal'

function Tags({ children }) {
  if (!children) return null
  return (
    <p className="mb-3 text-xs font-medium tracking-wide text-primary uppercase">
      {children}
    </p>
  )
}

function Cta() {
  return (
    <span className="inline-flex items-center gap-3 text-sm font-medium text-foreground">
      Read case study
      <span className="grid size-8 place-items-center rounded-full border border-border-strong transition-colors duration-300 ease-out group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
        <MoveRight
          className="size-3.5 transition-transform duration-300 ease-out motion-safe:group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </span>
    </span>
  )
}

const focusRing =
  'focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none focus-visible:ring-inset'

export const Casestudy5 = ({
  eyebrow = 'Case studies',
  title = 'Results our clients can point to',
  description = 'A closer look at how we plan, launch and measure campaigns that move pipeline.',
  featuredCasestudy,
  casestudies = [],
}) => {
  if (!featuredCasestudy) return null

  return (
    <section id="case-studies" className="content-container section-padding">
      <div className="mb-10 grid gap-4 lg:mb-14 lg:max-w-2xl">
        <Reveal
          as="p"
          className="text-sm font-medium tracking-wide text-primary uppercase"
        >
          {eyebrow}
        </Reveal>
        <Reveal
          as="h2"
          className="text-[clamp(1.75rem,3.5vw,2.75rem)] leading-[1.1] font-medium tracking-tight text-balance"
        >
          {title}
        </Reveal>
        <p className="text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
          {description}
        </p>
      </div>

      <Reveal className="overflow-hidden rounded-xl border border-border">
        {/* Featured */}
        <a
          href={featuredCasestudy.link || '#'}
          className={`group grid gap-8 bg-surface p-6 transition-colors duration-300 ease-out hover:bg-primary-soft motion-reduce:transition-none sm:p-8 lg:grid-cols-2 lg:gap-12 lg:p-12 ${focusRing}`}
        >
          <div className="flex flex-col justify-between gap-10">
            {featuredCasestudy.logo && (
              <img
                src={featuredCasestudy.logo}
                alt={featuredCasestudy.company || featuredCasestudy.title}
                loading="lazy"
                decoding="async"
                className="h-9 w-auto self-start object-contain"
              />
            )}

            <div>
              <Tags>{featuredCasestudy.tags}</Tags>
              <h3 className="mb-6 text-[clamp(1.5rem,3vw,2.5rem)] leading-[1.1] font-medium tracking-tight text-balance text-foreground">
                {featuredCasestudy.title}
                {featuredCasestudy.subtitle && (
                  <span className="text-muted-foreground">
                    {' '}
                    {featuredCasestudy.subtitle}
                  </span>
                )}
              </h3>
              <Cta />
            </div>
          </div>

          {featuredCasestudy.image && (
            <div className="isolate overflow-hidden rounded-lg border border-border bg-background">
              <img
                src={featuredCasestudy.image}
                alt={featuredCasestudy.title}
                loading="lazy"
                decoding="async"
                className="aspect-14/9 size-full object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
              />
            </div>
          )}
        </a>

        {/* List */}
        {casestudies.length > 0 && (
          <div className="flex border-t border-border">
            <div
              aria-hidden="true"
              className="hidden w-18 shrink-0 bg-[radial-gradient(var(--border)_1.25px,transparent_1.25px)] bg-size-[12px_12px] xl:block"
            />

            <div className="grid flex-1 divide-y divide-border lg:grid-cols-2 lg:divide-x lg:divide-y-0 xl:border-x xl:border-border">
              {casestudies.map((item, idx) => (
                <a
                  key={item.company || item.title || idx}
                  href={item.link || '#'}
                  className={`group flex flex-col justify-between gap-10 bg-background p-6 transition-colors duration-300 ease-out hover:bg-primary-soft motion-reduce:transition-none sm:p-8 xl:gap-14 ${focusRing}`}
                >
                  <div className="grid gap-6">
                    {item.logo && (
                      <img
                        src={item.logo}
                        alt={item.company || item.title}
                        loading="lazy"
                        decoding="async"
                        className="h-8 w-auto self-start object-contain"
                      />
                    )}
                    {item.image && (
                      <div className="isolate overflow-hidden rounded-lg border border-border bg-surface">
                        <img
                          src={item.image}
                          alt={item.title}
                          loading="lazy"
                          decoding="async"
                          className="aspect-16/10 size-full object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
                        />
                      </div>
                    )}
                  </div>

                  <div>
                    <Tags>{item.tags}</Tags>
                    <h3 className="mb-6 text-xl leading-snug font-medium tracking-tight text-balance text-foreground md:text-2xl">
                      {item.title}
                      {item.subtitle && (
                        <span className="text-muted-foreground"> {item.subtitle}</span>
                      )}
                    </h3>
                    <Cta />
                  </div>
                </a>
              ))}
            </div>

            <div
              aria-hidden="true"
              className="hidden w-18 shrink-0 bg-[radial-gradient(var(--border)_1.25px,transparent_1.25px)] bg-size-[12px_12px] xl:block"
            />
          </div>
        )}
      </Reveal>
    </section>
  )
}

export function Section_6() {
  return (
    <Casestudy5
      featuredCasestudy={{
        logo: '/footer/propertylogos/cxotechhub.svg',
        tags: 'Artificial Intelligence / Enterprise Solutions',
        title: 'Workflow Automation for the Digital Age.',
        subtitle: 'How to automate your workflow with AI.',
        image: '/trash/stripped-compressed-pink-themed-operations-command-center.webp',
        link: '#',
      }}
      casestudies={[
        {
          logo: '/footer/propertylogos/datacenterallianz.svg',
          tags: 'Data Migration / Software Solutions',
          title: 'Enhance data migration with AI.',
          subtitle: 'A data migration platform toward a data-driven future.',
          image: '',
          link: '#',
        },
        {
          logo: '/footer/propertylogos/digitaltechnologi.svg',
          tags: 'Artificial Intelligence / Data Solutions',
          title: 'Strategic AI for a future-proof business.',
          subtitle: 'Mastering AI for more efficient operations.',
          image: '',
          link: '#',
        },
      ]}
    />
  )
}
