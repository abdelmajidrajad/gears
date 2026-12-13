export const INQUIRY_TYPES = [
    { value: 'complaint', label: 'شكوى' },
    { value: 'suggestion', label: 'اقتراح' },
    { value: 'thanks', label: 'شكر' },
    { value: 'general', label: 'استفسار عام' },
    { value: 'support', label: 'دعم فني' },
    { value: 'partnership', label: 'شراكة' },
] as const

export type InquiryType = (typeof INQUIRY_TYPES)[number]['value']

export const CONTACT_FORM_COPY = {
    formTitle: 'أرسل لنا رسالة',
    fullName: {
        label: 'الاسم الكامل',
        placeholder: 'أدخل اسمك الكامل',
    },
    email: {
        label: 'البريد الإلكتروني',
        placeholder: 'name@example.com',
    },
    phone: {
        label: 'رقم الهاتف',
        placeholder: 'اختياري',
        hint: 'مثال: 0791234567',
    },
    subject: {
        label: 'نوع الاستفسار',
        placeholder: 'اختر نوع الاستفسار',
    },
    message: {
        label: 'الرسالة',
        placeholder: 'اكتب رسالتك هنا...',
    },
    submit: 'إرسال الرسالة',
    submitting: 'جارٍ الإرسال...',
    successTitle: 'تم فتح تطبيق البريد',
    successBody: 'أكمل إرسال الرسالة من تطبيق البريد لديك.',
    sendAnother: 'إرسال رسالة أخرى',
    errorTitle: 'حدث خطأ',
    errorBody: 'حدث خطأ أثناء محاولة فتح البريد. حاول مرة أخرى.',
    retry: 'إعادة المحاولة',
} as const

export const HERO_COPY = {
    eyebrow: 'أكاديمية غراس العلم',
    title: 'اتصل بنا',
    subtitle: 'نودّ سماع رأيك! تواصل معنا وسنرد عليك في أقرب وقت ممكن.',
} as const
