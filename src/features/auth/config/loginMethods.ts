import { AtSign, Mail, Phone } from 'lucide-react';
import React from "react";

export type LoginMethod = 'email' | 'phone' | 'telegram';

export type LoginFieldConfig = {
    label: string;
    name: string;
    type: 'email' | 'tel' | 'text';
    placeholder: string;
    icon: React.ElementType;
    autoComplete: string;
    inputMode?: 'email' | 'tel' | 'text';
};

export const LOGIN_METHODS: Record<LoginMethod, LoginFieldConfig> = {
    email: {
        label: 'البريد الإلكتروني',
        name: 'identifier',
        type: 'email',
        placeholder: 'name@example.com',
        icon: Mail,
        autoComplete: 'email',
        inputMode: 'email',
    },
    phone: {
        label: 'رقم الهاتف',
        name: 'identifier',
        type: 'tel',
        placeholder: '79XXXXXXX',
        icon: Phone,
        autoComplete: 'tel',
        inputMode: 'tel',
    },
    telegram: {
        label: 'معرّف تيليجرام',
        name: 'identifier',
        type: 'text',
        placeholder: 'username',
        icon: AtSign,
        autoComplete: 'off',
        inputMode: 'text',
    },
};

export const LOGIN_METHOD_ORDER: LoginMethod[] = ['email', 'phone', 'telegram'];
