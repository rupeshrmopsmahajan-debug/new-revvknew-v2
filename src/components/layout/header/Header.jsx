import { MoveUpRight } from 'lucide-react'
import ExpertisePanel from './panels/ExpertisePanel'
import ImpactPanel from './panels/ImpactPanel'
import MethodologiesPanel from './panels/MethodologiesPanel'
import VerticalsPanel from './panels/VerticalsPanel'
import { Logo } from '@/components/ui/Logo'
import { DirectionalMenu } from './DirectionalMenu'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher'

const items = [
  { label: 'Expertise', customContent: <ExpertisePanel /> },
  { label: 'Methodologies', customContent: <MethodologiesPanel /> },
  { label: 'Verticals', customContent: <VerticalsPanel /> },
  { label: 'Impact', customContent: <ImpactPanel /> },
  { label: 'Studio', href: '#' },
]

const logo = (
  <a
    href="/"
    className="z-10 block rounded-sm focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
    aria-label="Go to homepage"
  >
    <Logo className="h-6 w-auto sm:h-10" />
  </a>
)

const actions = (
  <>
    <a href="#" className="btn btn-primary">
      Engage <MoveUpRight className="h-4 w-4" />
    </a>
    <ThemeToggle />
    <LanguageSwitcher />
  </>
)

export function Header() {
  return <DirectionalMenu items={items} logo={logo} actions={actions} panelGap={10} />
}
