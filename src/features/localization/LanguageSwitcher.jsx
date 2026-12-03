import { useEffect, useRef, useState } from 'react'
import { Check, ChevronDown } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { defaultLanguage, languages } from '@/features/localization/languages'
import { cn } from '@/lib/cn'

export function LanguageSwitcher() {
  const { t, i18n } = useTranslation()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  const current =
    languages.find((l) => l.code === i18n.resolvedLanguage) ??
    languages.find((l) => l.code === defaultLanguage) ??
    languages[0]

  useEffect(() => {
    if (!open) return
    const onDown = (e) => {
      if (e.target instanceof Node && !ref.current?.contains(e.target)) {
        setOpen(false)
      }
    }
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const choose = (code) => {
    void i18n.changeLanguage(code)
    setOpen(false)
  }

  return (
    <div className="relative inline-block" ref={ref}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${t('language.label')}: ${current.name}`}
        onClick={() => setOpen((o) => !o)}
        className={cn(
          'inline-flex h-8 cursor-pointer items-center justify-center gap-1.5 rounded-md border border-border bg-background px-3 text-xs leading-none font-medium tracking-[-0.01em] whitespace-nowrap text-foreground transition-[border-color,background-color,transform] duration-200 active:scale-[0.98]',
          'hover:border-border-strong hover:bg-muted-foreground/5',
          open && 'border-border-strong bg-muted-foreground/5',
        )}
      >
        <span>{current.name}</span>
        <ChevronDown
          className={cn(
            'h-3.5 w-3.5 text-muted-foreground transition-transform duration-200',
            open && 'rotate-180 text-foreground',
          )}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={t('language.label')}
          className="absolute top-full right-0 z-50 mt-2 max-h-72 w-40 origin-top-right overflow-y-auto rounded-lg border border-border bg-popover p-1 text-popover-foreground shadow-pop"
        >
          {languages.map(({ code, label, name }) => {
            const active = code === current.code
            return (
              <li key={code} role="option" aria-selected={active} lang={code}>
                <button
                  type="button"
                  onClick={() => choose(code)}
                  className={cn(
                    'flex w-full cursor-pointer items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-xs transition-colors duration-150',
                    active
                      ? 'bg-primary-soft font-semibold text-primary'
                      : 'text-foreground hover:bg-muted-foreground/5',
                  )}
                >
                  <span className="text-[11px] font-semibold text-muted-foreground uppercase">
                    {label}
                  </span>
                  <span className="flex-1 truncate">{name}</span>
                  {active && <Check className="h-3.5 w-3.5 shrink-0 text-primary" />}
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
