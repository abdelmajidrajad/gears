import { Mail} from 'lucide-react';
import React from "react";

export type LoginMethod = 'email';

export type LoginFieldConfig = {
    label: string;
    name: string;
    type: string;
    placeholder: string;
    icon: React.ElementType;
};

export const LOGIN_METHODS: Record<LoginMethod, LoginFieldConfig> = {
    email: {
        label: 'البريد الإلكتروني',
        name: 'identifier',
        type: 'email',
        placeholder: 'name@example.com',
        icon: Mail,
    }
  }