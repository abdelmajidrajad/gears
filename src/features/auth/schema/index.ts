import{ z } from 'zod'
import {evaluatePassword} from  "../logic/passwordStrength";

export const loginSchema = z.discriminatedUnion('method', [
    z.object({
    method: z.literal('email'),
    identifier: z.string()
        .email('صيغة البريد الإلكتروني غير صحيحة (مثال: name@example.com)')
        .min(1,'حقل البريد الإلكتروني مطلوب'),
    password: z.string().min(6, 'كلمة المرور يجب أن تكون 6 أحرف على الأقل'),
}),
]);

export const registerSchema = z.object({
    firstName: z.string().min(1, "الاسم الأول مطلوب"),
    lastName: z.string().min(1, "الاسم الأخير مطلوب"),
    email: z.string().email("البريد الإلكتروني غير صحيح"),
    phone: z.string().min(8, "رقم الهاتف غير صحيح"),
    telegramId: z.string()
        .min(5, 'اسم تيليجرام يجب أن يكون 5-32 حرف')
        .max(32, 'اسم تيليجرام يجب أن يكون 5-32 حرف')
        .regex(/^[a-zA-Z0-9_]+$/, 'اسم تيليجرام يحتوي على أحرف غير مسموحة').optional(),
    password: z.string().min(8, "كلمة المرور يجب أن تكون 8 أحرف على الأقل"),
    confirmPassword: z.string(),
})
    .refine((data) => data.password === data.confirmPassword, {
    message: "كلمتا المرور غير متطابقتين",
    path: ["confirmPassword"],
}) .refine((data) => evaluatePassword(data.password).accepted, {
        message: 'كلمة المرور ضعيفة. اجعلها أقوى بإضافة حروف كبيرة وأرقام ورموز.',
        path: ["password"],
    });

export const forgotPasswordSchema = z.object({
    email: z.string().email("البريد الإلكتروني غير صحيح"),
});
export type LoginSchema = z.infer<typeof loginSchema>;
export type RegisterSchema = z.infer<typeof registerSchema>;
export type ForgotPasswordSchema = z.infer<typeof forgotPasswordSchema>;
