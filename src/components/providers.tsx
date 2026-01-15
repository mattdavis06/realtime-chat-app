'use client'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { RealtimeProvider } from '@upstash/realtime/client'
import { useState } from 'react'
import { Toaster } from 'react-hot-toast'

export const Providers = ({ children }: { children: React.ReactNode }) => {
  const [queryClient] = useState(() => new QueryClient())

  return (
    <RealtimeProvider>
      <QueryClientProvider client={queryClient}>
        {children}
        <Toaster
          position='top-right'
          toastOptions={{
            style: {
              background: '#18181b',
              color: '#fafafa',
              border: '1px solid #3f3f46',
              fontSize: '13px',
            },
            success: {
              iconTheme: {
                primary: '#22c55e',
                secondary: '#fafafa',
              },
            },
            error: {
              iconTheme: {
                primary: '#ef4444',
                secondary: '#fafafa',
              },
            },
          }}
        />
      </QueryClientProvider>
    </RealtimeProvider>
  )
}
