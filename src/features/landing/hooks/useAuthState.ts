'use client'

import { useSyncExternalStore } from 'react'
import type { AuthState } from '../schema'

/**
 * Reads whether a demo user is currently signed in.
 *
 * For now the auth feature persists mock users under the
 * `mock.users.v1` localStorage key and the active session under
 * `mock.session.v1`. When the real backend lands, swap this hook for
 * a cookie/session-based read — the rest of the landing page already
 * reads from `AuthState` and won't change.
 */
const SESSION_KEY = 'mock.session.v1'

function subscribe(onChange: () => void) {
    window.addEventListener('storage', onChange)
    return () => window.removeEventListener('storage', onChange)
}

function getSnapshot(): AuthState {
    try {
        return window.localStorage.getItem(SESSION_KEY) ? 'authenticated' : 'guest'
    } catch {
        return 'guest'
    }
}

function getServerSnapshot(): AuthState {
    return 'guest'
}

export function useAuthState(): AuthState {
    return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}
