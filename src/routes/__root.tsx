import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRouteWithContext,
} from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { TanStackDevtools } from '@tanstack/react-devtools'

import TanStackQueryDevtools from '../integrations/tanstack-query/devtools'
import { useThemeStore } from '../stores/theme.store'
import { CartProvider } from '../contexts/CartContext'
import { WishlistProvider } from '../contexts/WishlistContext'
import { FilterProvider } from '../contexts/FilterContext'
import { ToastProvider } from '../components/ui/toast'
import { Header } from '../components/layout/Header'
import { Footer } from '../components/layout/Footer'

import appCss from '../styles.css?url'

import type { QueryClient } from '@tanstack/react-query'

interface MyRouterContext {
  queryClient: QueryClient
}

export const Route = createRootRouteWithContext<MyRouterContext>()({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'BuyBuddy - Shop Smart, Live Better',
      },
      {
        name: 'description',
        content: 'Your trusted e-commerce destination in Bangladesh. Shop electronics, fashion, home goods and more with fast delivery and great prices.',
      },
    ],
    links: [
      {
        rel: 'stylesheet',
        href: appCss,
      },
      {
        rel: 'icon',
        href: '/favicon.ico',
      },
    ],
  }),

  component: RootComponent,
})

function RootComponent() {
  const { resolvedTheme } = useThemeStore()

  return (
    <html lang="en" className={resolvedTheme === 'dark' ? 'dark' : ''}>
      <head>
        <HeadContent />
      </head>
      <body className="min-h-screen flex flex-col">
        <CartProvider>
          <WishlistProvider>
            <FilterProvider>
              <ToastProvider>
                <Header />
                <main className="flex-1">
                  <Outlet />
                </main>
                <Footer />
              </ToastProvider>
            </FilterProvider>
          </WishlistProvider>
        </CartProvider>
        <TanStackDevtools
          config={{
            position: 'bottom-right',
          }}
          plugins={[
            {
              name: 'Tanstack Router',
              render: <TanStackRouterDevtoolsPanel />,
            },
            TanStackQueryDevtools,
          ]}
        />
        <Scripts />
      </body>
    </html>
  )
}
