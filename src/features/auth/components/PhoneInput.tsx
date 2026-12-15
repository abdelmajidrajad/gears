import { useRef } from 'react'
import { CountrySelect } from './CountrySelect'
import { Phone } from 'lucide-react'
import { onlyDigits, stripToNational } from '@/src/utils/digits'
import { phoneMaxLength } from '../data/authOptions'

type PhoneInputProps = {
    id: string
    label: string
    required?: boolean
    country: string
    onCountryChange: (dial: string) => void
    value: string
    onChange: (v: string) => void
    errorText?: string
    hint?: string
    placeholder?: string
}

export function PhoneInput({
                               id, label, required, country, onCountryChange, value, onChange, errorText, hint, placeholder,
                           }: PhoneInputProps) {
    const fieldRef = useRef<HTMLDivElement>(null)

    const handleChange = (raw: string) => {
        const western = onlyDigits(raw)
        const national = stripToNational(western, country)
        const max = phoneMaxLength(country)
        onChange(national.slice(0, max))
    }

    return (
        <div>
            <label htmlFor={id} className="mb-1.5 block md-typescale-label-medium font-bold! text-secondary-gray sm:md-typescale-label-large">
                {label}
                {required ? <span className="ms-1 text-rose-500" aria-hidden="true">*</span> : null}
            </label>

            <div
                ref={fieldRef}
                className="field-focus flex items-stretch rounded-md border border-divider bg-surface-card transition"
            >
                <div className="w-29 shrink-0 sm:w-31">
                    <CountrySelect
                        value={country}
                        onChange={onCountryChange}
                        anchorRef={fieldRef}
                    />
                </div>

                <div className="flex flex-1 items-center gap-2 px-2.5">
                    <Phone size={15} className="shrink-0 text-muted" aria-hidden="true" />
                    <input
                        id={id}
                        type="tel"
                        inputMode="numeric"
                        value={value}
                        onChange={(e) => handleChange(e.target.value)}
                        autoComplete="tel-national"
                        aria-invalid={errorText ? true : undefined}
                        placeholder={placeholder ?? 'رقم الهاتف'}
                        className="w-full min-w-0 bg-transparent py-2 md-typescale-body-medium text-ink placeholder:text-muted focus:outline-none sm:py-2.5"
                        required={required}
                    />
                </div>
            </div>

            {errorText ? (
                <p className="mt-1 field-error font-bold! md-typescale-label-small text-rose-600" role="alert">{errorText}</p>
            ) : hint ? (
                <p className="field-hint mt-1 md-typescale-label-small text-muted">{hint}</p>
            ) : null}
        </div>
    )
}