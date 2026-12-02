import { MainLayout } from '@/layouts/MainLayout'
import { RootLayout } from '@/layouts/RootLayout'
import { createBrowserRouter } from 'react-router'

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      {
        element: <MainLayout />,
        children: [
          {
            path: '/',
            lazy: async () => ({ Component: (await import('../pages/Home')).Home }),
          },

          {
            path: '*',
            lazy: async () => ({
              Component: (await import('../pages/NotFound')).NotFound,
            }),
          },
        ],
      },
    ],
  },
])
