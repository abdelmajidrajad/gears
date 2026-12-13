import type { ReactNode } from 'react'
import { Asterisk } from 'lucide-react'
import { Input } from '@/src/components/Input'

type BaseProps = {
    id: string
    label: string
    required?: boolean
    hint?: string
}

type InputFieldProps = BaseProps & {
    icon?: ReactNode
    trailing?: ReactNode
    type?: 'text' | 'email' | 'tel' | 'date' | 'number' | 'password'
    placeholder?: string
    value: string
    onChange: (v: string) => void
    onBlur?: () => void
    autoComplete?: string
    inputMode?: 'text' | 'email' | 'tel' | 'numeric' | 'decimal'
    dir?: 'rtl' | 'ltr' | 'auto'
    min?: string
    max?: string
    hasError?: boolean
    error?: string
    disabled?: boolean
}

export function ContactFieldInput({
    id,
    label,
    required,
    hint,
    icon,
    trailing,
    type = 'text',
    placeholder,
    value,
    onChange,
    onBlur,
    autoComplete,
    inputMode,
    dir = 'auto',
    min,
    max,
    hasError,
    error,
    disabled,
}: InputFieldProps) {
    return (
        <div>
            <label
                htmlFor={id}
                className="mb-1.5 flex items-center gap-1 md-typescale-label-medium font-bold! text-secondary-gray sm:md-typescale-label-large"
            >
                <span>{label}</span>
                {required && (
                    <Asterisk size={11} className="text-rose-500" aria-label="مطلوب" />
                )}
            </label>
            <Input
                id={id}
                type={type}
                value={value}
                onChange={onChange}
                onBlur={onBlur}
                icon={icon}
                trailing={trailing}
                placeholder={placeholder}
                autoComplete={autoComplete}
                inputMode={inputMode}
                dir={dir}
                min={min}
                max={max}
                required={required}
                disabled={disabled}
                hasError={hasError}
                aria-describedby={error ? `${id}-error` : undefined}
                aria-invalid={hasError ? true : undefined}
            />
            {error && (
                <p
                    id={`${id}-error`}
                    role="alert"
                    className="field-hint mt-1 md-typescale-label-small leading-snug text-rose-500"
                >
                    {error}
                </p>
            )}
            {hint && !error && (
                <p className="field-hint mt-1 md-typescale-label-small leading-snug text-muted">
                    {hint}
                </p>
            )}
        </div>
    )
}

type SelectFieldProps = BaseProps & {
    icon?: ReactNode
    placeholder?: string
    value: string
    onChange: (v: string) => void
    options: { value: string; label: string }[]
    dir?: 'rtl' | 'ltr' | 'auto'
    hasError?: boolean
    error?: string
}

export function ContactFieldSelect({
    id,
    label,
    required,
    hint,
    icon,
    placeholder,
    value,
    onChange,
    options,
    dir = 'auto',
    hasError,
    error,
}: SelectFieldProps) {
    return (
        <div>
            <label
                htmlFor={id}
                className="mb-1.5 flex items-center gap-1 md-typescale-label-medium font-bold! text-secondary-gray sm:md-typescale-label-large"
            >
                <span>{label}</span>
                {required && (
                    <Asterisk size={11} className="text-rose-500" aria-label="مطلوب" />
                )}
            </label>
            <div
                className={`field-focus relative flex items-center gap-2 rounded-md border bg-surface-card px-3 transition ${
                    hasError ? 'border-rose-500' : 'border-divider'
                }`}
            >
                {icon && <span className="shrink-0 text-muted">{icon}</span>}
                <select
                    id={id}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    dir={dir}
                    className="w-full appearance-none bg-transparent py-2 md-typescale-body-medium text-ink focus:outline-none sm:py-2.5"
                    required={required}
                    aria-describedby={error ? `${id}-error` : undefined}
                    aria-invalid={hasError ? true : undefined}
                >
                    <option value="" disabled>
                        {placeholder}
                    </option>
                    {options.map((o) => (
                        <option key={o.value} value={o.value}>
                            {o.label}
                        </option>
                    ))}
                </select>
                <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-e-3 text-muted"
                >
                    <svg
                        width="11"
                        height="11"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="m6 9 6 6 6-6" />
                    </svg>
                </span>
            </div>
            {error && (
                <p
                    id={`${id}-error`}
                    role="alert"
                    className="field-hint mt-1 md-typescale-label-small leading-snug text-rose-500"
                >
                    {error}
                </p>
            )}
            {hint && !error && (
                <p className="field-hint mt-1 md-typescale-label-small leading-snug text-muted">
                    {hint}
                </p>
            )}
        </div>
    )
}

type TextareaFieldProps = BaseProps & {
    placeholder?: string
    value: string
    onChange: (v: string) => void
    onBlur?: () => void
    dir?: 'rtl' | 'ltr' | 'auto'
    rows?: number
    hasError?: boolean
    error?: string
    maxLength?: number
    showCount?: boolean
}

export function ContactFieldTextarea({
    id,
    label,
    required,
    hint,
    placeholder,
    value,
    onChange,
    onBlur,
    dir = 'auto',
    rows = 5,
    hasError,
    error,
    maxLength,
    showCount,
}: TextareaFieldProps) {
    return (
        <div>
            <div className="mb-1.5 flex items-end justify-between gap-2">
                <label
                    htmlFor={id}
                    className="flex items-center gap-1 md-typescale-label-medium font-bold! text-secondary-gray sm:md-typescale-label-large"
                >
                    <span>{label}</span>
                    {required && (
                        <Asterisk size={11} className="text-rose-500" aria-label="مطلوب" />
                    )}
                </label>
                {showCount && typeof maxLength === 'number' && (
                    <span
                        aria-hidden="true"
                        className={`md-typescale-label-small ${
                            value.length >= maxLength ? 'text-rose-500' : 'text-muted'
                        }`}
                    >
                        {value.length} / {maxLength}
                    </span>
                )}
            </div>
            <textarea
                id={id}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                onBlur={onBlur}
                placeholder={placeholder}
                dir={dir}
                rows={rows}
                required={required}
                maxLength={maxLength}
                aria-describedby={error ? `${id}-error` : undefined}
                aria-invalid={hasError ? true : undefined}
                className={`field-focus w-full resize-none rounded-md border bg-surface-card px-3 py-2.5 md-typescale-body-medium text-ink placeholder:text-muted focus:outline-none sm:py-3 ${
                    hasError ? 'border-rose-500' : 'border-divider'
                }`}
            />
            {error && (
                <p
                    id={`${id}-error`}
                    role="alert"
                    className="field-hint mt-1 md-typescale-label-small leading-snug text-rose-500"
                >
                    {error}
                </p>
            )}
            {hint && !error && (
                <p className="field-hint mt-1 md-typescale-label-small leading-snug text-muted">
                    {hint}
                </p>
            )}
        </div>
    )
}
