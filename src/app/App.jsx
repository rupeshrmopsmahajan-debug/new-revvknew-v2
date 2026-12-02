import { RouterProvider } from 'react-router/dom'
import { Providers } from './providers'
import { router } from './router'
import { LazyMotion, domAnimation } from 'motion/react'

export function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <Providers>
        <RouterProvider router={router} />
      </Providers>
    </LazyMotion>
  )
}
