/**
 * Same-tab localStorage write notifications.
 *
 * The `storage` event only fires for *other* tabs, so hooks that mirror
 * localStorage into React state (useCurrentUser, useThemeMode) need to
 * observe same-tab writes too. This module installs ONE permanent,
 * idempotent patch on `Storage.prototype.setItem` and fans writes out to
 * registered listeners.
 *
 * Why not patch per-subscriber: each subscriber wrapping the previous patch
 * means the first cleanup restores the original function and silently breaks
 * every surviving subscriber's notifications. A single install + listener
 * registry makes subscribe/unsubscribe order-independent.
 */

type StorageWriteListener = (key: string) => void

const listeners = new Set<StorageWriteListener>()

let installed = false

function install(): void {
    if (installed) return
    if (typeof Storage === "undefined") return
    installed = true
    const originalSetItem = Storage.prototype.setItem
    Storage.prototype.setItem = function (key: string, value: string) {
        originalSetItem.call(this, key, value)
        for (const listener of listeners) {
            try {
                listener(key)
            } catch {
                /* a broken listener must not break other subscribers */
            }
        }
    }
}

/**
 * Observe same-tab localStorage writes. Returns an unsubscribe function.
 * Safe to call any number of times; unsubscription never affects others.
 */
export function onStorageWrite(listener: StorageWriteListener): () => void {
    install()
    listeners.add(listener)
    return () => {
        listeners.delete(listener)
    }
}
