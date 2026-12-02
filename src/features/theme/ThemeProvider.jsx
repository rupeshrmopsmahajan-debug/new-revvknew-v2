// import { useEffect, useState } from 'react'
// import { ThemeContext } from './theme-context'

// const KEY = 'theme'
// const mq = () => window.matchMedia('(prefers-color-scheme: dark)')

// const getStored = () => {
//   try {
//     const v = localStorage.getItem(KEY)
//     return v === 'light' || v === 'dark' ? v : 'system'
//   } catch {
//     return 'system'
//   }
// }

// export function ThemeProvider({ children }) {
//   const [theme, setThemeState] = useState(getStored)

//   useEffect(() => {
//     const apply = () => {
//       const dark = theme === 'dark' || (theme === 'system' && mq().matches)
//       document.documentElement.classList.toggle('dark', dark)
//       document.documentElement.style.colorScheme = dark ? 'dark' : 'light'
//     }
//     apply()
//     if (theme !== 'system') return
//     const m = mq()
//     m.addEventListener('change', apply) // follow OS changes live
//     return () => m.removeEventListener('change', apply)
//   }, [theme])

//   const setTheme = (next) => {
//     setThemeState(next)
//     try {
//       localStorage.setItem(KEY, next)
//     } catch {
//       /* ignore */
//     }
//   }

//   return (
//     <ThemeContext.Provider value={{ theme, setTheme }}>{children}</ThemeContext.Provider>
//   )
// }
import { useEffect, useState } from 'react'
import { ThemeContext } from './theme-context'

const KEY = 'theme'

const getStored = () => {
  try {
    const v = localStorage.getItem(KEY)
    return v === 'light' || v === 'dark' ? v : 'system'
  } catch {
    return 'system'
  }
}

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(getStored)

  useEffect(() => {
    const el = document.documentElement
    if (theme === 'system') delete el.dataset.theme
    else el.dataset.theme = theme
  }, [theme])

  const setTheme = (next) => {
    setThemeState(next)
    try {
      if (next === 'system') localStorage.removeItem(KEY)
      else localStorage.setItem(KEY, next)
    } catch {
      /* ignore */
    }
  }

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}