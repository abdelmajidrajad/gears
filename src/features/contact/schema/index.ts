import { z } from 'zod'

const phoneRegex = /^[\d\s\-\+\(\)]{7,20}$/

export const contactSchema = z.object({
    fullName: z
        .string()
        .min(2, 'الاسم قصير جداً')
        .max(100, 'الاسم طويل جداً')
        .nonempty('الرجاء إدخال الاسم الكامل'),
    email: z
        .string()
        .nonempty('الرجاء إدخال البريد الإلكتروني')
        .email('البريد الإلكتروني غير صحيح'),
    phone: z
        .string()
        .optional()
        .refine(
            (val) => !val || val === '' || phoneRegex.test(val),
            'رقم الهاتف غير صحيح',
        ),
    subject: z.string().nonempty('الرجاء اختيار نوع الاستفسار'),
    message: z
        .string()
        .min(10, 'الرسالة قصيرة جداً')
        .max(2000, 'الرسالة طويلة جداً (الحد الأقصى 2000 حرف)')
        .nonempty('الرجاء كتابة رسالتك'),
    honeypot: z.string().max(0),
})

export type ContactFormData = z.infer<typeof contactSchema>

export type ContactFieldName = keyof ContactFormData
