import type { User } from '@/src/types/user'
import {LoginMethod} from "../type"

export type MockUserRole = 'student' | 'faculty' | 'staff'

type SeedUser = {
    email: string
    password: string
    firstName: string
    lastName: string
    role: MockUserRole
}

export const MOCK_USERS: SeedUser[] = [
    {
        email: 'student@giras.edu',
        password: 'student123',
        firstName: 'Sarah',
        lastName: 'Smith',
        role: 'student',
    },
    {
        email: 'faculty@giras.edu',
        password: 'faculty123',
        firstName: 'Morgan',
        lastName: 'Lee',
        role: 'faculty',
    },
    {
        email: 'staff@giras.edu',
        password: 'staff123',
        firstName: 'Admin',
        lastName: 'Khalil',
        role: 'staff',
    },
]

export const MOCK_OTP = '123456'

export const MOCK_CREDENTIALS = MOCK_USERS.map((u) => ({
    role: u.role,
    email: u.email,
    password: u.password,
}))

const STORAGE_KEY = 'mock.users.v1'

function loadRaw(): User[] | null {
    if (typeof window === 'undefined') return null
    try {
        const raw = window.localStorage.getItem(STORAGE_KEY)
        if (!raw) return null
        const parsed = JSON.parse(raw)
        return Array.isArray(parsed) ? (parsed as User[]) : null
    } catch {
        return null
    }
}

function saveRaw(users: User[]): void {
    if (typeof window === 'undefined') return
    try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(users))
    } catch {
        /* ignore quota / privacy errors */
    }
}

function generateId(): string {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
        return crypto.randomUUID()
    }
    return `u_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`
}

function deriveUsername(firstName: string, lastName: string): string {
    const base = `${firstName}.${lastName}`
        .toLowerCase()
        .replace(/[^\p{L}\p{N}._-]/gu, '')
        .slice(0, 24) || 'user'
    const suffix = Math.random().toString(36).slice(2, 6)
    return `${base}.${suffix}`
}

function seedUsersFromMocks(): User[] {
    const seeded: User[] = MOCK_USERS.map((m) => ({
        id: generateId(),
        firstname: m.firstName,
        lastname: m.lastName,
        username: deriveUsername(m.firstName, m.lastName),
        email: m.email,
        phone: '',
        password: m.password,
        telegramName: '',
        registrationDate: new Date().toISOString(),
    }))
    saveRaw(seeded)
    return seeded
}

export function getAllUsers(): User[] {
    const stored = loadRaw()
    if (stored && stored.length > 0) return stored
    return seedUsersFromMocks()
}

export function findMockUser(identifier: string, password: string, method: LoginMethod): User | null {
    const normalized = identifier.trim().toLowerCase();
    const normalizedPhone = identifier.replace(/\D/g, '');
    const normalizedTelegram = identifier.replace(/^@/, '').trim().toLowerCase();
    return getAllUsers().find((u) => {
        let match = false;
        if (method === 'email') {
            match = u.email.toLowerCase() === normalized;
        } else if (method === 'phone') {
            match = (u.phone ?? '').replace(/\D/g, '') === normalizedPhone;
        } else if (method === 'telegram') {
            match = (u.telegramName ?? '').replace(/^@/, '').trim().toLowerCase() === normalizedTelegram;
        }
        return match && u.password === password;
    }) ?? null
}

export function emailExists(email: string): boolean {
    const normalized = email.trim().toLowerCase()
    return getAllUsers().some((u) => u.email.toLowerCase() === normalized)
}

export function phoneExists(phone: string): boolean {
    const normalized = phone.replace(/\D/g, '').trim()
    if (!normalized) return false
    return getAllUsers().some((u) => (u.phone ?? '').replace(/\D/g, '') === normalized)
}

export function telegramExists(telegram: string): boolean {
    const normalized = telegram.replace(/^@/, '').trim().toLowerCase()
    if (!normalized) return false
    return getAllUsers().some((u) => (u.telegramName ?? '').trim().toLowerCase() === normalized)
}

export function verifyMockOtp(code: string): boolean {
    return code === MOCK_OTP
}

export type RegisterResult =
    | { ok: true; user: User }
    | { ok: false; reason: 'duplicate_email' }

export function registerUser(payload: User): RegisterResult {
    const normalizedEmail = payload.email.trim().toLowerCase()
    const users = getAllUsers()

    if (users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
        return { ok: false, reason: 'duplicate_email' }
    }

    const user: User = {
        id: generateId(),
        firstname: payload.firstname.trim(),
        lastname: payload.lastname.trim(),
        username: deriveUsername(payload.firstname, payload.lastname),
        email: normalizedEmail,
        phone: payload.phone?.trim() || '',
        telegramName: payload.telegramName?.trim() || '',
        password: payload.password,
        registrationDate: new Date().toISOString(),
    }

    users.push(user)
    saveRaw(users)
    return { ok: true, user }
}

export function resetMockUsers(): void {
    if (typeof window === 'undefined') return
    window.localStorage.removeItem(STORAGE_KEY)
}
