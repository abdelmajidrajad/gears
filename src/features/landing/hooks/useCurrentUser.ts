'use client'

import { useSyncExternalStore } from 'react'
import { onStorageWrite } from '@/src/lib/storageEvents'

export interface CurrentUser {
    email: string
    userId: string
    firstname: string
    lastname: string
    fullName: string
    gender?: "male" | "female"
}

const SESSION_KEY = 'mock.session.v1'

function subscribe(onChange: () => void) {
    window.addEventListener('storage', onChange)
    // Same-tab writes: observed via the shared, idempotent storage-write
    // registry (never patch/restore per subscriber — that silently breaks
    // other subscribers when one of them unmounts).
    const offWrite = onStorageWrite((key) => {
        if (key === SESSION_KEY) {
            onChange()
        }
    })
    return () => {
        window.removeEventListener('storage', onChange)
        offWrite()
    }
}

interface SessionData {
    email: string
    userId: string
    firstname: string
    lastname: string
    gender?: "male" | "female"
}

// Cache keyed on the raw stored JSON so the returned object identity is stable
// while storage is unchanged (required by useSyncExternalStore / Object.is).
let cachedRaw: string | null | undefined; // undefined = never read
let cachedUser: CurrentUser | null = null;

function parseUser(raw: string): CurrentUser | null {
    try {
        const data: SessionData = JSON.parse(raw);
        return {
            email: data.email,
            userId: data.userId,
            firstname: data.firstname,
            lastname: data.lastname,
            fullName: `${data.firstname} ${data.lastname}`,
            gender: data.gender,
        };
    } catch {
        return null;
    }
}

export function getSnapshot(): CurrentUser | null {
    let raw: string | null = null;
    try {
        raw = window.localStorage.getItem(SESSION_KEY);
    } catch {
        raw = null;
    }
    if (raw !== cachedRaw) {
        cachedRaw = raw;
        cachedUser = raw === null ? null : parseUser(raw);
    }
    return cachedUser;
}

function getServerSnapshot(): null {
    return null
}

export function useCurrentUser(): CurrentUser | null {
    return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}
