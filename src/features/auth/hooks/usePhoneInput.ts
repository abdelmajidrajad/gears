"use client"

import {useMemo, useState} from "react";
import {phoneMaxLength , type PhoneValidation, validatePhoneForDial} from "@/src/features/auth/data/authOptions";


interface UsePhoneInputReturn {
    country: string;
    setCountry: (dial: string) => void;
    phone: string;
    setPhone: (value: string) => void;
    phoneTouched: boolean;
    setPhoneTouched: (touched: boolean) => void;
    handleCountryChange: (value: string)=> void;
    handlePhoneChange: (value: string)=> void;
    phoneCheck: PhoneValidation;
    phoneErrorText: string | undefined;
    expectedPhoneLength: number;
    phoneValid: boolean;
    reset: () => void;
}


export const usePhoneInput = (initialCountry: string = '+962') : UsePhoneInputReturn => {
    const [country, setCountry] = useState<string>(initialCountry);
    const [phone, setPhone] = useState<string>('');
    const [phoneTouched, setPhoneTouched] = useState<boolean>(false);

    const expectedPhoneLength = useMemo(() => phoneMaxLength(country), [country]);
    const phoneCheck = useMemo( ()=>validatePhoneForDial(country, phone),[country,phone]);
    const phoneValid = phoneCheck.ok

    const phoneErrorMessage = (check: PhoneValidation, touched: boolean): string | undefined => {
        if (!touched || check.ok) return undefined;
        if (check.reason === 'not_digits') return 'يجب أن يحتوي رقم الهاتف على أرقام فقط.';
        if (check.reason === 'empty') return 'يرجى إدخال رقم الهاتف.';
        if (check.reason === 'pattern') return 'هذا الرقم لا يتوافق مع بصمة شركة الاتصالات للدولة المختارة.';
        if (check.reason === 'length') {
            const n = check.expectedLength ?? 0;
            return `يجب أن يتكون رقم الهاتف من ${n} رقمًا بالضبط.`;
        }
        return undefined;
    };
    const phoneErrorText =useMemo(() => phoneErrorMessage(phoneCheck, phoneTouched),[phoneCheck, phoneTouched]);

    const handleCountryChange = (value: string): void => {
        setCountry(value);
        if (!phoneTouched) setPhoneTouched(true);
    };
    const handlePhoneChange = (value: string) => {
        setPhone(value);
        if (!phoneTouched) setPhoneTouched(true);
    };
    const reset = () => {
        setCountry(initialCountry);
        setPhone('');
        setPhoneTouched(false);
    };

    return {
        country,
        setCountry,
        phone,
        setPhone,
        phoneTouched,
        setPhoneTouched,
        handleCountryChange,
        handlePhoneChange,
        phoneCheck,
        phoneErrorText,
        expectedPhoneLength,
        phoneValid,
        reset,
    };
}