import { LenisScroll } from '@/components/ui/LenisScroll'
import { Preloader } from '@/components/ui/Preloader'
import { Suspense, useCallback, useState } from 'react'
import { Outlet, ScrollRestoration } from 'react-router'

const PRELOADER_KEY = 'hasVisited'

export function RootLayout() {
  const [showPreloader, setShowPreloader] = useState(() => {
    try {
      return !sessionStorage.getItem(PRELOADER_KEY)
    } catch {
      return false
    }
  })

  const handleComplete = useCallback(() => {
    try {
      sessionStorage.setItem(PRELOADER_KEY, 'true')
    } catch {
      // Ignore storage errors in restricted environments
    }
    setShowPreloader(false)
  }, [])
  return (
    <>
      {showPreloader && <Preloader onComplete={handleComplete} />}
      <LenisScroll />
      <Suspense fallback={null}>
        <Outlet />
      </Suspense>
      <ScrollRestoration />
    </>
  )
}
