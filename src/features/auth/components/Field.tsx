import type { ReactNode } from 'react'
import { Asterisk } from 'lucide-react'

type BaseProps = {
    id: string
    label: string
    required?: boolean
    hint?: string
    delayClass?: string
}

type InputProps = BaseProps & {
    icon?: ReactNode
    trailing?: ReactNode
    type?: 'text' | 'email' | 'tel' | 'date' | 'number' | 'password'
    placeholder?: string
    value: string
    onChange: (v: string) => void
    onBlur?: () => void
    autoComplete?: string
    inputMode?: 'text' | 'email' | 'tel' | 'numeric' | 'decimal'
    dir?: 'rtl' | 'rtl' | 'auto'
    min?: string
    max?: string
}

export function FieldInput({
                               id, label, required, hint, icon, trailing, type = 'text', placeholder, value, onChange, onBlur,
                               autoComplete, inputMode, dir = 'auto', min, max, delayClass,
                           }: InputProps) {
    return (
        <div className={delayClass}>
            <label htmlFor={id} className="mb-1.5 flex items-center gap-1 md-typescale-label-medium font-bold! text-secondary-gray sm:md-typescale-label-large">
                <span>{label}</span>
                {required && (
                    <Asterisk size={11} className="text-rose-500" aria-label='مطلوب' />
                )}
            </label>
            <div className="field-focus flex items-center gap-2 rounded-md border border-slate-300 bg-white px-3 transition">
                {icon && <span className="shrink-0 text-slate-400">{icon}</span>}
                <input
                    id={id}
                    type={type}
                    value={value}
                    placeholder={placeholder}
                    onChange={(e) => onChange(e.target.value)}
                    onBlur={onBlur}
                    autoComplete={autoComplete}
                    inputMode={inputMode}
                    dir={dir}
                    min={min}
                    max={max}
                    className="w-full bg-transparent py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none sm:py-2.5"
                    required={required}
                />
                {trailing}
            </div>
            {hint && <p className="mt-1 text-[11px] leading-snug text-slate-500">{hint}</p>}
        </div>
    )
}

type SelectProps = BaseProps & {
    icon?: ReactNode
    placeholder?: string
    value: string
    onChange: (v: string) => void
    options: { value: string; label: string }[]
    dir?: 'rtl' | 'rtl' | 'auto'
}

export function FieldSelect({
                                id, label, required, hint, icon, placeholder, value, onChange, options, dir = 'auto', delayClass,
                            }: SelectProps) {
    return (
        <div className={delayClass}>
            <label htmlFor={id} className="mb-1.5 flex items-center gap-1 md-typescale-label-medium font-bold! text-secondary-gray sm:md-typescale-label-large">
                <span>{label}</span>
                {required && (
                    <Asterisk size={11} className="text-rose-500" aria-label='مطلوب' />
                )}
            </label>
            <div className="field-focus relative flex items-center gap-2 rounded-md border border-slate-300 bg-white px-3 transition">
                {icon && <span className="shrink-0 text-slate-400">{icon}</span>}
                <select
                    id={id}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    dir={dir}
                    className="w-full appearance-none bg-transparent py-2 md-typescale-body-medium text-ink focus:outline-none sm:py-2.5"
                    required={required}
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
                <span aria-hidden="true" className="pointer-events-none absolute inset-e-3 text-muted">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                </span>
            </div>
            {hint && <p className="field-hint mt-1 md-typescale-label-small leading-snug text-muted">{hint}</p>}
        </div>
    )
}

type RadioGroupProps = BaseProps & {
    name: string
    value: string
    onChange: (v: string) => void
    options: { value: string; label: string }[]
}

export function FieldRadioGroup({ id, name, label, required, hint, value, onChange, options, delayClass }: RadioGroupProps) {
    return (
        <div className={delayClass}>
            <span className="field-label mb-1.5 flex items-center gap-1 md-typescale-label-medium font-bold! text-secondary-gray sm:md-typescale-label-large">
                <span>{label}</span>
                {required && (
                    <Asterisk size={11} className="text-rose-500" aria-label='مطلوب' />
                )}
            </span>
            <div id={id} role="radiogroup" aria-label={label} className="flex flex-wrap gap-2">
                {options.map((o) => {
                    const checked = value === o.value
                    return (
                        <label
                            key={o.value}
                            className={`flex cursor-pointer items-center gap-2 rounded-md border px-3 py-2 text-[12px] transition sm:text-[13px] ${checked
                                ? 'border-[#1e3a5f] bg-[#eef3fb] text-[#1e3a5f]'
                                : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400'
                            }`}
                        >
                            <input
                                type="radio"
                                name={name}
                                value={o.value}
                                checked={checked}
                                onChange={() => onChange(o.value)}
                                className="h-3.5 w-3.5 accent-ink"
                                required={required}
                            />
                            <span>{o.label}</span>
                        </label>
                    )
                })}
            </div>
            {hint && <p className="field-hint mt-1 md-typescale-label-small leading-snug text-muted">{hint}</p>}
        </div>
    )
}