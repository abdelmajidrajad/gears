'use client'

import { useState, type ReactNode } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

/**
 * Mounts the async-loading cache used by playlist thumbnails. Thumbnails are
 * immutable, so staleTime is infinite (fetch once per session) and the query
 * cache acts as the memory layer above the Cache API disk layer.
 */
export function ThumbnailProvider({ children }: { children: ReactNode }) {
    const [client] = useState(
        () =>
            new QueryClient({
                defaultOptions: {
                    queries: {
                        staleTime: Infinity,
                        gcTime: 30 * 60 * 1000,
                        retry: false,
                        refetchOnWindowFocus: false,
                    },
                },
            }),
    )
    return <QueryClientProvider client={client}>{children}</QueryClientProvider>
}
