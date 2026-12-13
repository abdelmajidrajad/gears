'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import {
    fetchProfile,
    setStoredWishlistOverride,
} from '../data/mockProfile'
import type {
    FetchStatus,
    MockVariant,
    ProfileData,
    WishlistItem,
} from '../types'

interface UseProfileData {
    status: FetchStatus
    data: ProfileData | null
    error: string | null
    retry: () => void
    removeWishlistItem: (id: string) => Promise<void>
    removingId: string | null
    removeError: string | null
    clearRemoveError: () => void
}

export function useProfileData(variant: MockVariant, fail: boolean): UseProfileData {
    const [status, setStatus] = useState<FetchStatus>('loading')
    const [data, setData] = useState<ProfileData | null>(null)
    const [error, setError] = useState<string | null>(null)
    const [removingId, setRemovingId] = useState<string | null>(null)
    const [removeError, setRemoveError] = useState<string | null>(null)
    const [reloadKey, setReloadKey] = useState(0)
    const dataRef = useRef<ProfileData | null>(null)

    useEffect(() => {
        let cancelled = false
        fetchProfile(variant, fail)
            .then((res) => {
                if (cancelled) return
                dataRef.current = res
                setData(res)
                setStatus('ready')
            })
            .catch((e: unknown) => {
                if (cancelled) return
                setError(e instanceof Error ? e.message : 'unknown')
                setStatus('error')
            })
        return () => {
            cancelled = true
        }
    }, [variant, fail, reloadKey])

    const retry = useCallback(() => {
        setStatus('loading')
        setError(null)
        setReloadKey((k) => k + 1)
    }, [])

    const clearRemoveError = useCallback(() => {
        setRemoveError(null)
    }, [])

    const removeWishlistItem = useCallback(
        async (id: string) => {
            const current = dataRef.current
            if (!current) return
            const target = current.wishlist.find((w) => w.id === id)
            if (!target) return
            const previous = current.wishlist
            const next: WishlistItem[] = current.wishlist.filter((w) => w.id !== id)
            dataRef.current = { ...current, wishlist: next }
            setData(dataRef.current)
            setRemovingId(id)
            setRemoveError(null)
            try {
                setStoredWishlistOverride(next)
            } catch {
                dataRef.current = { ...current, wishlist: previous }
                setData(dataRef.current)
                setRemoveError('wishlist_remove_failed')
            } finally {
                setRemovingId(null)
            }
        },
        [],
    )

    return {
        status,
        data,
        error,
        retry,
        removeWishlistItem,
        removingId,
        removeError,
        clearRemoveError,
    }
}
