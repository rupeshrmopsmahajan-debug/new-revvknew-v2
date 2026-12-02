import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Logo } from '../../ui/Logo'
import { ThemeToggle } from '../../../features/theme/ThemeToggle'
import { LanguageSwitcher } from '@/features/localization/LanguageSwitcher'

const TOP_LINK_GROUPS = [
  {
    title: 'Expertise',
    links: [
      { label: 'BANT Lead Gen', href: '#bant-lead-gen' },
      { label: 'Executive Appointments', href: '#executive-appointments' },
      { label: 'SQL Generation', href: '#sql-generation' },
      { label: 'Content Syndication', href: '#content-syndication' },
      { label: 'Email Marketing', href: '#email-marketing' },
      { label: 'Survey Intelligence', href: '#survey-intelligence' },
    ],
  },
  {
    title: 'Methodologies',
    links: [
      { label: 'Paid Social Optimization', href: '#paid-social-optimization' },
      { label: 'White-Label Reporting', href: '#white-label-reporting' },
      { label: 'Webinar Acceleration', href: '#webinar-acceleration' },
      { label: 'In-Market MQL Conversion', href: '#in-market-mql-conversion' },
      { label: 'BANT-to-SQL Transition', href: '#bant-to-sql-transition' },
      { label: 'ABM Account Expansion', href: '#abm-account-expansion' },
    ],
  },
  {
    title: 'Impact',
    links: [
      { label: 'Client Success Stories', href: '#client-success-stories' },
      { label: 'ROI & Value Tools', href: '#roi-value-tools' },
      { label: 'Agency Partner Portal', href: '#agency-partner-portal' },
    ],
  },
  {
    title: 'Studio',
    links: [
      { label: 'Our Studio', href: '#our-studio' },
      { label: 'Growth Science', href: '#growth-science' },
      { label: 'Our Philosophy', href: '#our-philosophy' },
      { label: 'Compliance & Outcomes', href: '#compliance-outcomes' },
    ],
  },
]

const BOTTOM_LINK_GROUPS = [
  {
    title: 'Verticals',
    links: [
      { label: 'Technology & Emerging SaaS', href: '#tech-saas' },
      { label: 'FinTech & Financial Services', href: '#fintech' },
      { label: 'Life Sciences & Healthcare', href: '#life-sciences' },
      { label: 'Retail & Consumer Goods', href: '#retail' },
      { label: 'Real Estate & Infrastructure', href: '#real-estate' },
      { label: 'Manufacturing & Industrials', href: '#manufacturing' },
      { label: 'Public & Philanthropic', href: '#public-philanthropic' },
    ],
  },
  {
    title: 'Services',
    links: [
      { label: 'YouTube Growth', href: '#youtube-growth' },
      { label: 'Webinar Management', href: '#webinar-management' },
      { label: 'Event Registrations', href: '#event-registrations' },
      { label: 'Market Research', href: '#market-research' },
      { label: 'Performance Analytics', href: '#performance-analytics' },
      { label: 'CRM Integration', href: '#crm-integration' },
    ],
  },
  {
    title: 'Social',
    links: [
      { label: 'LinkedIn', href: 'https://linkedin.com' },
      { label: 'Instagram', href: 'https://instagram.com' },
      { label: 'X', href: 'https://x.com' },
      { label: 'Facebook', href: 'https://facebook.com' },
      { label: 'YouTube', href: 'https://youtube.com' },
    ],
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

function LinkGroup({ title, links }) {
  return (
    <div>
      <h3 className="panel-eyebrow">{title}</h3>
      <ul className="space-y-3">
        {links.map(({ label, href }) => (
          <li key={label}>
            <a
              href={href}
              className="footer-link"
              {...(href.startsWith('http')
                ? { target: '_blank', rel: 'noopener noreferrer' }
                : {})}
            >
              <span className="footer-link-text">{label}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
  }

  return (
    <footer className="border-t border-border">
      <div className="content-container section-padding">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <a
              href="/"
              className="block w-fit rounded-sm focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
              aria-label="Go to homepage"
            >
              <Logo className="h-8 w-auto sm:h-10" />
            </a>

            <p className="text-body mt-5 max-w-xs">
              Demand generation and media solutions for B2B brands that want to be seen.
            </p>

            <div className="mt-8">
              <p className="panel-eyebrow mb-2">Contact sales</p>
              <a
                href="mailto:njagani@revvknew.com"
                className="inline-block rounded-sm text-base font-semibold break-all text-foreground transition-colors duration-200 hover:text-primary focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
              >
                njagani@revvknew.com
              </a>
            </div>

            <div className="mt-8 max-w-sm">
              <label
                htmlFor="footer-newsletter-email"
                className="panel-eyebrow mb-2 block"
              >
                Stay in the loop
              </label>
              <form onSubmit={handleSubmit} className="flex items-center gap-2">
                <input
                  id="footer-newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (subscribed) setSubscribed(false)
                  }}
                  placeholder="your@email.com"
                  className="w-full rounded-control border border-border bg-surface px-5 py-2.5 text-sm text-foreground transition-colors placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none motion-reduce:transition-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="btn btn-primary shrink-0 px-4"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
              <p
                className="mt-2 min-h-4 text-xs font-medium text-primary"
                role="status"
                aria-live="polite"
              >
                {subscribed ? 'Thanks for subscribing!' : ''}
              </p>
            </div>

            <div className="mt-6 flex items-center gap-4">
              <ThemeToggle />
              <LanguageSwitcher />
            </div>
          </div>

          <div className="space-y-12 lg:col-span-8">
            {[TOP_LINK_GROUPS, BOTTOM_LINK_GROUPS].map((groups, i) => (
              <div
                key={i}
                className={`grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4 ${
                  i === 1 ? 'border-t border-dashed border-border pt-12' : ''
                }`}
              >
                {groups.map((group) => (
                  <LinkGroup key={group.title} {...group} />
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="my-12 border-t border-border" />

        <div>
          <h3 className="panel-eyebrow mb-4 text-center sm:text-left">
            Explore our media properties
          </h3>

          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
            {LOGOS.map(({ src, name, href }) => (
              <li key={src} className="flex">
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="group flex w-full items-center justify-center p-3 sm:p-4"
                >
                  <img
                    src={`/propertylogos/${src}`}
                    alt={name}
                    className="h-7 w-auto max-w-32.5 object-contain opacity-75 grayscale transition-all duration-300 ease-in-out group-hover:opacity-100 group-hover:grayscale-0 motion-reduce:transition-none sm:h-8 sm:max-w-37.5"
                    loading="lazy"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 text-sm font-medium text-muted-foreground sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Revvknew Media. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#cookie-policy" className="footer-link">
              <span className="footer-link-text">Cookie Policy</span>
            </a>
            <a href="#privacy-policy" className="footer-link">
              <span className="footer-link-text">Privacy Policy</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
