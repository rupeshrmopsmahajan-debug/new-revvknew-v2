import { useTheme } from '@/features/theme/useTheme'
import { Sun, Moon, Monitor } from 'lucide-react'
import { cn } from '@/lib/cn'

const OPTIONS = [
  { value: 'light', label: 'Light', icon: Sun },
  { value: 'system', label: 'System', icon: Monitor },
  { value: 'dark', label: 'Dark', icon: Moon },
]

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const foundIndex = OPTIONS.findIndex((o) => o.value === theme)
  const index = foundIndex === -1 ? 1 : foundIndex

  return (
    <div
      role="radiogroup"
      aria-label="Theme"
      className="relative inline-grid h-8 grid-cols-3 items-center rounded-md border border-border bg-background p-0.5 text-foreground transition-[border-color,background-color] duration-200 hover:border-border-strong"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0.5 bottom-0.5 left-0.5 w-[calc((100%-0.25rem)/3)] rounded-[calc(var(--radius-sm)-2px)] bg-primary-soft transition-transform duration-200"
        style={{ transform: `translateX(calc(${index} * 100%))` }}
      />
      {OPTIONS.map(({ value, label, icon: Icon }) => {
        const active = theme === value
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={label}
            title={label}
            onClick={() => setTheme(value)}
            className={cn(
              'relative z-10 grid h-full w-7 cursor-pointer place-items-center rounded-[calc(var(--radius-sm)-2px)] transition-colors duration-150',
              active ? 'text-primary' : 'text-muted-foreground hover:text-foreground',
            )}
          >
            <Icon className="h-3.5 w-3.5" />
          </button>
        )
      })}
    </div>
  )
}
