export type CountryOption = {
    code: string
    name: string
    nameAr: string
    dial: string
    flagCode: string
}

const FLAG_CDN = 'https://flagcdn.com'
export function flagUrl(code: string): string {
    return `${FLAG_CDN}/${code.toLowerCase()}.svg`
}

export const COUNTRIES: CountryOption[] = [
    { code: 'EG', name: 'Egypt', nameAr: 'مصر', dial: '+20', flagCode: 'eg' },
    { code: 'SA', name: 'Saudi Arabia', nameAr: 'السعودية', dial: '+966', flagCode: 'sa' },
    { code: 'AE', name: 'United Arab Emirates', nameAr: 'الإمارات', dial: '+971', flagCode: 'ae' },
    { code: 'JO', name: 'Jordan', nameAr: 'الأردن', dial: '+962', flagCode: 'jo' },
    { code: 'LB', name: 'Lebanon', nameAr: 'لبنان', dial: '+961', flagCode: 'lb' },
    { code: 'PS', name: 'Palestine', nameAr: 'فلسطين', dial: '+970', flagCode: 'ps' },
    { code: 'IQ', name: 'Iraq', nameAr: 'العراق', dial: '+964', flagCode: 'iq' },
    { code: 'KW', name: 'Kuwait', nameAr: 'الكويت', dial: '+965', flagCode: 'kw' },
    { code: 'QA', name: 'Qatar', nameAr: 'قطر', dial: '+974', flagCode: 'qa' },
    { code: 'BH', name: 'Bahrain', nameAr: 'البحرين', dial: '+973', flagCode: 'bh' },
    { code: 'OM', name: 'Oman', nameAr: 'عُمان', dial: '+968', flagCode: 'om' },
    { code: 'YE', name: 'Yemen', nameAr: 'اليمن', dial: '+967', flagCode: 'ye' },
    { code: 'MA', name: 'Morocco', nameAr: 'المغرب', dial: '+212', flagCode: 'ma' },
    { code: 'TN', name: 'Tunisia', nameAr: 'تونس', dial: '+216', flagCode: 'tn' },
    { code: 'DZ', name: 'Algeria', nameAr: 'الجزائر', dial: '+213', flagCode: 'dz' },
    { code: 'LY', name: 'Libya', nameAr: 'ليبيا', dial: '+218', flagCode: 'ly' },
    { code: 'SD', name: 'Sudan', nameAr: 'السودان', dial: '+249', flagCode: 'sd' },
    { code: 'SY', name: 'Syria', nameAr: 'سوريا', dial: '+963', flagCode: 'sy' },
    { code: 'TR', name: 'Türkiye', nameAr: 'تركيا', dial: '+90', flagCode: 'tr' },
    { code: 'IR', name: 'Iran', nameAr: 'إيران', dial: '+98', flagCode: 'ir' },
    { code: 'PK', name: 'Pakistan', nameAr: 'باكستان', dial: '+92', flagCode: 'pk' },
    { code: 'IN', name: 'India', nameAr: 'الهند', dial: '+91', flagCode: 'in' },
    { code: 'BD', name: 'Bangladesh', nameAr: 'بنغلاديش', dial: '+880', flagCode: 'bd' },
    { code: 'GB', name: 'United Kingdom', nameAr: 'المملكة المتحدة', dial: '+44', flagCode: 'gb' },
    { code: 'US', name: 'United States', nameAr: 'الولايات المتحدة', dial: '+1', flagCode: 'us' },
    { code: 'CA', name: 'Canada', nameAr: 'كندا', dial: '+1', flagCode: 'ca' },
    { code: 'DE', name: 'Germany', nameAr: 'ألمانيا', dial: '+49', flagCode: 'de' },
    { code: 'FR', name: 'France', nameAr: 'فرنسا', dial: '+33', flagCode: 'fr' },
    { code: 'ES', name: 'Spain', nameAr: 'إسبانيا', dial: '+34', flagCode: 'es' },
    { code: 'IT', name: 'Italy', nameAr: 'إيطاليا', dial: '+39', flagCode: 'it' },
    { code: 'NL', name: 'Netherlands', nameAr: 'هولندا', dial: '+31', flagCode: 'nl' },
    { code: 'SE', name: 'Sweden', nameAr: 'السويد', dial: '+46', flagCode: 'se' },
    { code: 'NO', name: 'Norway', nameAr: 'النرويج', dial: '+47', flagCode: 'no' },
    { code: 'RU', name: 'Russia', nameAr: 'روسيا', dial: '+7', flagCode: 'ru' },
    { code: 'CN', name: 'China', nameAr: 'الصين', dial: '+86', flagCode: 'cn' },
    { code: 'JP', name: 'Japan', nameAr: 'اليابان', dial: '+81', flagCode: 'jp' },
    { code: 'KR', name: 'South Korea', nameAr: 'كوريا الجنوبية', dial: '+82', flagCode: 'kr' },
    { code: 'MY', name: 'Malaysia', nameAr: 'ماليزيا', dial: '+60', flagCode: 'my' },
    { code: 'ID', name: 'Indonesia', nameAr: 'إندونيسيا', dial: '+62', flagCode: 'id' },
    { code: 'AU', name: 'Australia', nameAr: 'أستراليا', dial: '+61', flagCode: 'au' },
    { code: 'BR', name: 'Brazil', nameAr: 'البرازيل', dial: '+55', flagCode: 'br' },
    { code: 'ZA', name: 'South Africa', nameAr: 'جنوب أفريقيا', dial: '+27', flagCode: 'za' },
    { code: 'NG', name: 'Nigeria', nameAr: 'نيجيريا', dial: '+234', flagCode: 'ng' },
    { code: 'KE', name: 'Kenya', nameAr: 'كينيا', dial: '+254', flagCode: 'ke' },
]

export const PHONE_LENGTH_BY_DIAL: Record<string, number> = {
    '+20': 10,   // EG
    '+966': 9,   // SA
    '+971': 9,   // AE
    '+962': 9,   // JO
    '+961': 7,   // LB
    '+970': 9,   // PS
    '+964': 10,  // IQ
    '+965': 8,   // KW
    '+974': 8,   // QA
    '+973': 8,   // BH
    '+968': 8,   // OM
    '+967': 9,   // YE
    '+212': 9,   // MA
    '+216': 8,   // TN
    '+213': 9,   // DZ
    '+218': 9,   // LY
    '+249': 9,   // SD
    '+963': 9,   // SY
    '+90': 10,   // TR
    '+98': 10,   // IR
    '+92': 10,   // PK
    '+91': 10,   // IN
    '+880': 10,  // BD
    '+44': 10,   // GB
    '+1': 10,    // US/CA
    '+49': 10,   // DE
    '+33': 9,    // FR
    '+34': 9,    // ES
    '+39': 10,   // IT
    '+31': 9,    // NL
    '+46': 9,    // SE
    '+47': 8,    // NO
    '+7': 10,    // RU
    '+86': 11,   // CN
    '+81': 10,   // JP
    '+82': 10,   // KR
    '+60': 9,    // MY
    '+62': 9,    // ID
    '+61': 9,    // AU
    '+55': 10,   // BR
    '+27': 9,    // ZA
    '+234': 10,  // NG
    '+254': 9,   // KE
}

export const MOBILE_PATTERNS_BY_DIAL: Record<string, RegExp> = {
    '+20': /^1[0125]\d{8}$/,                    // EG
    '+966': /^5\d{8}$/,                         // SA
    '+971': /^5\d{8}$/,                         // AE
    '+962': /^7[7-9]\d{7}$/,                    // JO
    '+961': /^[37]\d{6}$/,                      // LB
    '+970': /^5\d{8}$/,                         // PS
    '+964': /^7\d{9}$/,                         // IQ
    '+965': /^[569]\d{7}$/,                     // KW
    '+974': /^[3567]\d{7}$/,                    // QA
    '+973': /^[36]\d{7}$/,                      // BH
    '+968': /^9\d{7}$/,                         // OM
    '+967': /^7[01378]\d{7}$/,                  // YE
    '+212': /^[67]\d{8}$/,                      // MA
    '+216': /^[2459]\d{7}$/,                    // TN
    '+213': /^[567]\d{8}$/,                     // DZ
    '+218': /^9\d{8}$/,                         // LY
    '+249': /^9\d{8}$/,                         // SD
    '+963': /^9\d{8}$/,                         // SY
    '+90': /^5\d{9}$/,                          // TR
    '+98': /^9\d{9}$/,                          // IR
    '+92': /^3\d{9}$/,                          // PK
    '+91': /^[6-9]\d{9}$/,                      // IN
    '+880': /^1[3-9]\d{8}$/,                    // BD
    '+44': /^7\d{9}$/,                          // GB
    '+1': /^[2-9]\d{2}[2-9]\d{6}$/,             // US/CA
    '+49': /^1[5-7]\d{8}$/,                     // DE
    '+33': /^[67]\d{8}$/,                       // FR
    '+34': /^[67]\d{8}$/,                       // ES
    '+39': /^3\d{9}$/,                          // IT
    '+31': /^6\d{8}$/,                          // NL
    '+46': /^7\d{8}$/,                          // SE
    '+47': /^[49]\d{7}$/,                       // NO
    '+7': /^9\d{9}$/,                           // RU
    '+86': /^1[3-9]\d{9}$/,                     // CN
    '+81': /^[7-9]0\d{8}$/,                     // JP
    '+82': /^1[016-9]\d{8}$/,                   // KR
    '+60': /^1[1-9]\d{7}$/,                     // MY
    '+62': /^[89]\d{8}$/,                       // ID
    '+61': /^4\d{8}$/,                          // AU
    '+55': /^9\d{9}$/,                          // BR
    '+27': /^[678]\d{8}$/,                      // ZA
    '+234': /^[789]\d{9}$/,                     // NG
    '+254': /^7\d{8}$/,                         // KE
}

export type PhoneValidationReason = 'empty' | 'not_digits' | 'length' | 'pattern'

export type PhoneValidation = {
    ok: boolean
    reason?: PhoneValidationReason
    expectedLength?: number
}

export function phoneMaxLength(dial: string): number {
    return PHONE_LENGTH_BY_DIAL[dial] ?? 15
}

export function validatePhoneForDial(dial: string, phone: string): PhoneValidation {
    const rawDigits = onlyDigits(phone)
    if (rawDigits.length === 0) return { ok: false, reason: 'empty' }

    const expected = PHONE_LENGTH_BY_DIAL[dial]
    if (!expected) return { ok: true }

    const national = stripToNational(rawDigits, dial)
    if (national.length !== expected) {
        return { ok: false, reason: 'length', expectedLength: expected }
    }

    const pattern = MOBILE_PATTERNS_BY_DIAL[dial]
    if (pattern && !pattern.test(national)) {
        return { ok: false, reason: 'pattern', expectedLength: expected }
    }
    return { ok: true }
}

import { onlyDigits, stripToNational } from '@/src/utils/digits'