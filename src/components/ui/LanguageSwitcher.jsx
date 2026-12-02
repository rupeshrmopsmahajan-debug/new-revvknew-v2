import { useEffect, useRef, useState } from 'react'
import { Check, ChevronDown } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { defaultLanguage, languages } from '@/config/languages'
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
          'flex cursor-pointer items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-medium',
          'border-border bg-white/60 text-gray-800 backdrop-blur-md transition-all',
          'hover:bg-gray-50 dark:bg-foreground/5 dark:text-neutral-200 dark:hover:bg-neutral-800',
        )}
      >
        <span>{current.label}</span>
        <span>{current.name}</span>
        <ChevronDown
          className={cn(
            'h-4 w-4 transition-transform duration-200',
            open && 'rotate-180',
          )}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={t('language.label')}
          className={cn(
            'absolute top-full right-0 z-50 mt-2 max-h-72 w-32 origin-top-right overflow-y-auto rounded-xl border p-1 shadow-soft',
            'dark:border-border-dark border-border bg-background backdrop-blur-xl dark:bg-foreground/5',
          )}
        >
          {languages.map(({ code, label, name }) => {
            const active = code === current.code
            return (
              <li key={code} role="option" aria-selected={active} lang={code}>
                <button
                  type="button"
                  onClick={() => choose(code)}
                  className={cn(
                    'flex w-full cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors',
                    active
                      ? 'font-semibold text-primary'
                      : 'text-gray-800 hover:bg-gray-100 dark:text-neutral-200 dark:hover:bg-neutral-800',
                  )}
                >
                  <span className="text-xs font-semibold text-muted-foreground">
                    {label}
                  </span>
                  <span className="flex-1 truncate">{name}</span>
                  {active && <Check className="h-4 w-4 shrink-0 text-primary" />}
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
