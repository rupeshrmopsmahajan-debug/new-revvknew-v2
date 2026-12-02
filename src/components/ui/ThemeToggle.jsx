// import { Sun, Moon, Monitor } from 'lucide-react'
// import { useTheme } from '@/features/theme/useTheme'

// const OPTIONS = [
//   { value: 'light', label: 'Light', icon: Sun },
//   { value: 'system', label: 'System', icon: Monitor },
//   { value: 'dark', label: 'Dark', icon: Moon },
// ]

// export function ThemeToggle() {
//   const { theme, setTheme } = useTheme()
//   const index = OPTIONS.findIndex((o) => o.value === theme)

//   return (
//     <div
//       role="radiogroup"
//       aria-label="Theme"
//       className="relative inline-grid grid-cols-3 rounded-full border border-border bg-background p-0.5 dark:border-zinc-800 dark:bg-foreground/5"
//     >
//       <span
//         aria-hidden
//         className="absolute inset-y-0.5 left-0.5 w-[calc((100%-4px)/3)] rounded-full bg-background shadow-sm transition-transform duration-200 dark:bg-foreground/10"
//         style={{ transform: `translateX(${index * 100}%)` }}
//       />
//       {OPTIONS.map(({ value, label, icon: Icon }) => (
//         <button
//           key={value}
//           type="button"
//           role="radio"
//           aria-checked={theme === value}
//           aria-label={label}
//           title={label}
//           onClick={() => setTheme(value)}
//           className={`relative z-10 grid size-6 cursor-pointer place-items-center rounded-full transition-colors ${
//             theme === value
//               ? 'text-zinc-900 dark:text-zinc-100'
//               : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
//           }`}
//         >
//           <Icon className="size-3" />
//         </button>
//       ))}
//     </div>
//   )
// }
import { useTheme } from '@/features/theme/useTheme';
import { Sun, Moon, Monitor } from 'lucide-react'
 // or '@/features/theme/useTheme' if @ alias is configured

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
      className="relative inline-grid grid-cols-3 rounded-full border border-border p-0.5"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-y-0.5 left-0.5 w-[calc((100%-4px)/3)] rounded-full bg-foreground/10 transition-transform duration-200"
        style={{ transform: `translateX(${index * 100}%)` }}
      />
      {OPTIONS.map(({ value, label, icon: Icon }) => (
        <button
          key={value}
          type="button"
          role="radio"
          aria-checked={theme === value}
          aria-label={label}
          title={label}
          onClick={() => setTheme(value)}
          className={`relative z-10 grid size-7 place-items-center rounded-full transition-opacity ${
            theme === value ? 'opacity-100' : 'opacity-50 hover:opacity-100'
          }`}
        >
          <Icon className="size-3.5" />
        </button>
      ))}
    </div>
  )
}