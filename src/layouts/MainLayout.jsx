import { Outlet } from 'react-router'
// import { Footer } from '@/components/layout/footer/Footer'
import { Header } from '@/components/layout/header/Header'

export function MainLayout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main id="main" className="flex-1">
        <Outlet />
      </main>
      {/* <Footer /> */}
    </div>
  )
}
