import { Mail, Plus } from 'lucide-react'
import { Logo } from '@/components/ui/Logo'
import { LogoFooterBottom } from '@/components/ui/LogoFooterBottom'

const LINK_GROUPS = [
  {
    title: 'Expertise',
    links: [
      { label: 'BANT Lead Gen', href: '#bant-lead-gen' },
      { label: 'Executive Appointments', href: '#executive-appointments' },
      { label: 'SQL Generation', href: '#sql-generation' },
      { label: 'Content Syndication', href: '#content-syndication' },
      { label: 'Email Marketing', href: '#email-marketing' },
    ],
  },
  {
    title: 'Methodologies',
    links: [
      { label: 'Paid Social Optimization', href: '#paid-social-optimization' },
      { label: 'White-Label Reporting', href: '#white-label-reporting' },
      { label: 'Webinar Acceleration', href: '#webinar-acceleration' },
      { label: 'In-Market MQL Conversion', href: '#in-market-mql-conversion' },
      { label: 'ABM Account Expansion', href: '#abm-account-expansion' },
    ],
  },
  {
    title: 'Verticals',
    links: [
      { label: 'Technology & SaaS', href: '#tech-saas' },
      { label: 'FinTech & Financial Services', href: '#fintech' },
      { label: 'Life Sciences & Healthcare', href: '#life-sciences' },
      { label: 'Retail & Consumer Goods', href: '#retail' },
      { label: 'Manufacturing & Industrials', href: '#manufacturing' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Our Studio', href: '#our-studio' },
      { label: 'Growth Science', href: '#growth-science' },
      { label: 'Client Success Stories', href: '#client-success-stories' },
      { label: 'ROI & Value Tools', href: '#roi-value-tools' },
      { label: 'Compliance & Outcomes', href: '#compliance-outcomes' },
    ],
  },
]

const SOCIAL_LINKS = [
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com',
    icon: (
      <span className="inline-flex size-4 items-center justify-center" aria-hidden="true">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="32px"
          height="32px"
          viewBox="0 0 32 32"
        >
          <g class="nc-icon-wrapper" fill="#1C1F21">
            <path d="M10.202,2.098c-1.49,.07-2.507,.308-3.396,.657-.92,.359-1.7,.84-2.477,1.619-.776,.779-1.254,1.56-1.61,2.481-.345,.891-.578,1.909-.644,3.4-.066,1.49-.08,1.97-.073,5.771s.024,4.278,.096,5.772c.071,1.489,.308,2.506,.657,3.396,.359,.92,.84,1.7,1.619,2.477,.779,.776,1.559,1.253,2.483,1.61,.89,.344,1.909,.579,3.399,.644,1.49,.065,1.97,.08,5.771,.073,3.801-.007,4.279-.024,5.773-.095s2.505-.309,3.395-.657c.92-.36,1.701-.84,2.477-1.62s1.254-1.561,1.609-2.483c.345-.89,.579-1.909,.644-3.398,.065-1.494,.081-1.971,.073-5.773s-.024-4.278-.095-5.771-.308-2.507-.657-3.397c-.36-.92-.84-1.7-1.619-2.477s-1.561-1.254-2.483-1.609c-.891-.345-1.909-.58-3.399-.644s-1.97-.081-5.772-.074-4.278,.024-5.771,.096m.164,25.309c-1.365-.059-2.106-.286-2.6-.476-.654-.252-1.12-.557-1.612-1.044s-.795-.955-1.05-1.608c-.192-.494-.423-1.234-.487-2.599-.069-1.475-.084-1.918-.092-5.656s.006-4.18,.071-5.656c.058-1.364,.286-2.106,.476-2.6,.252-.655,.556-1.12,1.044-1.612s.955-.795,1.608-1.05c.493-.193,1.234-.422,2.598-.487,1.476-.07,1.919-.084,5.656-.092,3.737-.008,4.181,.006,5.658,.071,1.364,.059,2.106,.285,2.599,.476,.654,.252,1.12,.555,1.612,1.044s.795,.954,1.051,1.609c.193,.492,.422,1.232,.486,2.597,.07,1.476,.086,1.919,.093,5.656,.007,3.737-.006,4.181-.071,5.656-.06,1.365-.286,2.106-.476,2.601-.252,.654-.556,1.12-1.045,1.612s-.955,.795-1.608,1.05c-.493,.192-1.234,.422-2.597,.487-1.476,.069-1.919,.084-5.657,.092s-4.18-.007-5.656-.071M21.779,8.517c.002,.928,.755,1.679,1.683,1.677s1.679-.755,1.677-1.683c-.002-.928-.755-1.679-1.683-1.677,0,0,0,0,0,0-.928,.002-1.678,.755-1.677,1.683m-12.967,7.496c.008,3.97,3.232,7.182,7.202,7.174s7.183-3.232,7.176-7.202c-.008-3.97-3.233-7.183-7.203-7.175s-7.182,3.233-7.174,7.203m2.522-.005c-.005-2.577,2.08-4.671,4.658-4.676,2.577-.005,4.671,2.08,4.676,4.658,.005,2.577-2.08,4.671-4.658,4.676-2.577,.005-4.671-2.079-4.676-4.656h0"></path>
          </g>
        </svg>
      </span>
    ),
  },
  {
    name: 'Instagram',
    href: 'https://instagram.com',
    icon: (
      <span className="inline-flex size-4 items-center justify-center" aria-hidden="true">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="32px"
          height="32px"
          viewBox="0 0 32 32"
        >
          <g class="nc-icon-wrapper" fill="#1C1F21">
            <path
              d="M26.111,3H5.889c-1.595,0-2.889,1.293-2.889,2.889V26.111c0,1.595,1.293,2.889,2.889,2.889H26.111c1.595,0,2.889-1.293,2.889-2.889V5.889c0-1.595-1.293-2.889-2.889-2.889ZM10.861,25.389h-3.877V12.87h3.877v12.519Zm-1.957-14.158c-1.267,0-2.293-1.034-2.293-2.31s1.026-2.31,2.293-2.31,2.292,1.034,2.292,2.31-1.026,2.31-2.292,2.31Zm16.485,14.158h-3.858v-6.571c0-1.802-.685-2.809-2.111-2.809-1.551,0-2.362,1.048-2.362,2.809v6.571h-3.718V12.87h3.718v1.686s1.118-2.069,3.775-2.069,4.556,1.621,4.556,4.975v7.926Z"
              fill-rule="evenodd"
            ></path>
          </g>
        </svg>
      </span>
    ),
  },
  {
    name: 'X',
    href: 'https://x.com',
    icon: (
      <span className="inline-flex size-4 items-center justify-center" aria-hidden="true">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="32px"
          height="32px"
          viewBox="0 0 32 32"
        >
          <g class="nc-icon-wrapper" fill="#1C1F21">
            <path d="M18.42,14.009L27.891,3h-2.244l-8.224,9.559L10.855,3H3.28l9.932,14.455L3.28,29h2.244l8.684-10.095,6.936,10.095h7.576l-10.301-14.991h0Zm-3.074,3.573l-1.006-1.439L6.333,4.69h3.447l6.462,9.243,1.006,1.439,8.4,12.015h-3.447l-6.854-9.804h0Z"></path>
          </g>
        </svg>
      </span>
    ),
  },
  {
    name: 'Facebook',
    href: 'https://facebook.com',
    icon: (
      <span className="inline-flex size-4 items-center justify-center" aria-hidden="true">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="32px"
          height="32px"
          viewBox="0 0 32 32"
        >
          <g class="nc-icon-wrapper" fill="#1C1F21">
            <path d="M31.331,8.248c-.368-1.386-1.452-2.477-2.829-2.848-2.496-.673-12.502-.673-12.502-.673,0,0-10.007,0-12.502,.673-1.377,.37-2.461,1.462-2.829,2.848-.669,2.512-.669,7.752-.669,7.752,0,0,0,5.241,.669,7.752,.368,1.386,1.452,2.477,2.829,2.847,2.496,.673,12.502,.673,12.502,.673,0,0,10.007,0,12.502-.673,1.377-.37,2.461-1.462,2.829-2.847,.669-2.512,.669-7.752,.669-7.752,0,0,0-5.24-.669-7.752ZM12.727,20.758V11.242l8.364,4.758-8.364,4.758Z"></path>
          </g>
        </svg>
      </span>
    ),
  },
  {
    name: 'YouTube',
    href: 'https://youtube.com',
    icon: (
      <span className="inline-flex size-4 items-center justify-center" aria-hidden="true">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="32px"
          height="32px"
          viewBox="0 0 32 32"
        >
          <g class="nc-icon-wrapper" fill="#1C1F21">
            <path d="M16,2c-7.732,0-14,6.268-14,14,0,6.566,4.52,12.075,10.618,13.588v-9.31h-2.887v-4.278h2.887v-1.843c0-4.765,2.156-6.974,6.835-6.974,.887,0,2.417,.174,3.043,.348v3.878c-.33-.035-.904-.052-1.617-.052-2.296,0-3.183,.87-3.183,3.13v1.513h4.573l-.786,4.278h-3.787v9.619c6.932-.837,12.304-6.74,12.304-13.897,0-7.732-6.268-14-14-14Z"></path>
          </g>
        </svg>
      </span>
    ),
  },
]

const AI_PROMPT = encodeURIComponent(
  'Tell me about Revvknew Media and their B2B demand generation and media solutions.',
)

const ASK_AI_LINKS = [
  {
    name: 'Claude',
    href: `https://claude.ai/new?q=${AI_PROMPT}`,
    icon: (
      <span className="inline-flex size-4 items-center justify-center" aria-hidden="true">
        {/* Paste Claude SVG here */}
        <img src="/footer/claude-ai-icon.svg" alt="" />
      </span>
    ),
  },
  {
    name: 'ChatGPT',
    href: `https://chatgpt.com/?q=${AI_PROMPT}`,
    icon: (
      <span className="inline-flex size-4 items-center justify-center" aria-hidden="true">
        <img src="/footer/chatgpt-icon.svg" alt="" />
      </span>
    ),
  },
  {
    name: 'Gemini',
    href: `https://gemini.google.com/app?q=${AI_PROMPT}`,
    icon: (
      <span className="inline-flex size-4 items-center justify-center" aria-hidden="true">
        <img src="/footer/google-gemini-icon.svg" alt="" />
      </span>
    ),
  },
]

const LOGOS = [
  {
    src: 'artificialintech.svg',
    name: 'Artificial Intelligence in Tech',
    href: 'https://artificialintech.com',
  },
  { src: 'cxotechhub.svg', name: 'CXO Tech Hub', href: 'https://cxotechhub.com' },
  {
    src: 'datacenterallianz.svg',
    name: 'Data Center Allianz',
    href: 'https://datacenterallianz.com',
  },
  {
    src: 'digitaltechnologi.svg',
    name: 'Digital Technologi',
    href: 'https://digitaltechnologi.com',
  },
  { src: 'fintechvire.svg', name: 'FinTech Vire', href: 'https://fintechvire.com' },
  { src: 'martechavenue.svg', name: 'MarTech Avenue', href: 'https://martechavenue.com' },
]

const EYEBROW = 'text-md font-semibold tracking-[0.14em] text-muted-foreground uppercase'

const LINK =
  'group/link inline-flex items-center rounded-sm py-0.5 text-md leading-snug text-muted-foreground transition-colors duration-200 hover:text-foreground motion-reduce:transition-none'

const LINK_TEXT =
  'bg-[linear-gradient(var(--primary),var(--primary))] bg-[length:0_1px] bg-[position:0_100%] bg-no-repeat transition-[background-size] duration-300 group-hover/link:bg-[length:100%_1px] group-focus-visible/link:bg-[length:100%_1px] motion-reduce:transition-none'

const externalProps = (href) =>
  href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {}

function FooterLink({ label, href, className = '' }) {
  return (
    <a href={href} className={`${LINK} ${className}`} {...externalProps(href)}>
      <span className={LINK_TEXT}>{label}</span>
    </a>
  )
}

function SocialIcons() {
  return (
    <div>
      <h3 className={EYEBROW}>Follow us</h3>
      <ul className="mt-3 flex flex-wrap items-center gap-2 lg:justify-end">
        {SOCIAL_LINKS.map(({ name, href, icon }) => (
          <li key={name}>
            <a
              href={href}
              aria-label={name}
              title={name}
              {...externalProps(href)}
              className="inline-flex size-9 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors duration-200 hover:border-border-strong hover:bg-muted-foreground/5 hover:text-primary motion-reduce:transition-none"
            >
              {icon}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

function AskAI() {
  return (
    <div>
      <h3 className={EYEBROW}>Ask AI about us</h3>
      <ul className="mt-3 flex flex-wrap items-center gap-2 lg:justify-end">
        {ASK_AI_LINKS.map(({ name, href, icon }) => (
          <li key={name}>
            <a
              href={href}
              {...externalProps(href)}
              className="inline-flex items-center gap-2 rounded-md border border-border px-3 py-2 text-xs font-medium text-muted-foreground transition-colors duration-200 hover:border-border-strong hover:bg-muted-foreground/5 hover:text-foreground motion-reduce:transition-none"
            >
              {icon}
              <span>{name}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden border-t bg-background text-foreground">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-80 bg-[radial-gradient(70%_100%_at_50%_100%,var(--primary-soft),transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/2 -z-10 h-64 w-[70%] -translate-x-1/2 rounded-full bg-primary/25 blur-3xl"
      />

      <div className="content-container pt-12 sm:pt-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-5">
            <a href="/" aria-label="Go to homepage" className="block w-fit rounded-sm">
              <Logo className="h-8 w-auto sm:h-10" />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Demand generation and media solutions for B2B brands that want to be seen.
            </p>
            <a
              href="mailto:njagani@revvknew.com"
              className="mt-5 inline-flex items-center gap-2 rounded-md text-sm font-semibold break-all transition-colors duration-200 hover:text-primary motion-reduce:transition-none"
            >
              <Mail className="size-4 shrink-0 text-primary" aria-hidden="true" />
              njagani@revvknew.com
            </a>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-6 lg:col-start-7 lg:items-end lg:text-right">
            <SocialIcons />
            <AskAI />
          </div>
        </div>

        <nav
          aria-label="Footer"
          className="mt-12 hidden gap-x-8 gap-y-10 border-t pt-10 sm:grid sm:grid-cols-2 lg:grid-cols-4"
        >
          {LINK_GROUPS.map(({ title, links }) => (
            <div key={title}>
              <h3 className={EYEBROW}>{title}</h3>
              <ul className="mt-4 grid gap-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <FooterLink {...link} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <nav aria-label="Footer" className="mt-10 grid gap-1 border-t pt-6 sm:hidden">
          {LINK_GROUPS.map(({ title, links }) => (
            <details key={title} className="group rounded-xl open:bg-primary-soft">
              <summary className="flex h-14 cursor-pointer list-none items-center justify-between px-4 [&::-webkit-details-marker]:hidden">
                <span className={EYEBROW}>{title}</span>
                <Plus
                  className="size-4 text-muted-foreground transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </summary>
              <ul className="px-4 pb-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <FooterLink {...link} className="min-h-11 w-full" />
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </nav>

        <div className="mt-10 border-t pt-8">
          <h3 className={`${EYEBROW} mb-5`}>Explore our media properties</h3>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {LOGOS.map(({ src, name, href }) => (
              <li key={src} className="flex">
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="group flex w-full items-center justify-center rounded-lg border border-transparent p-4 backdrop-blur-sm transition-[border-color,background-color] duration-200 motion-reduce:transition-none"
                >
                  <img
                    src={`/footer/propertylogos/${src}`}
                    alt={name}
                    loading="lazy"
                    className="h-7 w-auto max-w-32 object-contain opacity-75 grayscale transition-[opacity,filter] duration-300 group-hover:opacity-100 group-hover:grayscale-0 motion-reduce:transition-none sm:h-8"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t py-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Revvknew Media. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <FooterLink label="Cookie Policy" href="#cookie-policy" />
            <FooterLink label="Privacy Policy" href="#privacy-policy" />
          </div>
        </div>
      </div>

      {/* <p
        aria-hidden="true"
        className="pointer-events-none mb-[-0.18em] bg-[linear-gradient(to_bottom,color-mix(in_oklab,var(--color-primary)_62%,transparent),transparent_85%)] bg-clip-text text-center text-[clamp(96px,24vw,350px)] leading-[0.9] tracking-[-0.04em] text-transparent select-none [-webkit-background-clip:text] max-md:text-[30vw]"
      >
        revvknew
      </p> */}
      {/* <div
  aria-hidden="true"
  style={{
    maskImage: "url('/public/footer/propertylogos/digitaltechnologi.svg')",
    WebkitMaskImage: "url('/public/footer/propertylogos/digitaltechnologi.svg')",
    maskSize: "contain",
    WebkitMaskSize: "contain",
    maskRepeat: "no-repeat",
    WebkitMaskRepeat: "no-repeat",
    maskPosition: "center",
    WebkitMaskPosition: "center",
  }}
  className="pointer-events-none mx-auto mb-[-0.18em] h-[clamp(96px,24vw,350px)] w-full max-w-[90vw] bg-[linear-gradient(to_bottom,color-mix(in_oklab,var(--color-primary)_62%,transparent),transparent_85%)] select-none max-md:h-[30vw]"
/> */}
      <LogoFooterBottom
        aria-hidden="true"
        className="pointer-events-none mx-auto mb-[-0.18em] h-auto w-[clamp(280px,78vw,1150px)] mask-[linear-gradient(to_bottom,black,transparent_85%)] opacity-65 select-none [-webkit-mask-image:linear-gradient(to_bottom,black,transparent_95%)] max-md:w-[92vw]"
      />
    </footer>
  )
}
