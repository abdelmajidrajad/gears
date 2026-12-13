export type LoginMethod = "email";
import {UserCore} from "@/src/types/user"

export interface Login {
    identifier: LoginMethod;
    password: string;
}

export interface Register extends UserCore {
    countryCode: string;
    phone: string;
    password: string;
    confirmPassword: string;
}

export interface ForgotPassword {
    email: string;
    otp: number;
}

export interface ResetPassword {
    password: string;
    confirmPassword: string;
}