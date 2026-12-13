export type Gender = 'male' | 'female'

export type EducationLevel =
    | 'high_school'
    | 'bachelor'
    | 'master'
    | 'phd'
    | 'other'

export type Participation = 'yes' | 'no'

export type HowKnewSource =
    | 'social_media'
    | 'friend'
    | 'search'
    | 'event'
    | 'university'
    | 'other'

export interface UserCore {
    id: string
    firstname: string
    lastname: string
    username: string
    email: string
    phone: string
    password: string
    telegramName: string
    nameAr?: string
    nameEn?: string
    avatarUrl?: string
}

export interface UserProfile extends UserCore{
    dateOfBirth?: string
    gender?: Gender
    nationality?: string
    residence?: string
    education?: EducationLevel
    participated?: Participation
    participatedDetails?: string
    howKnew?: HowKnewSource
    howKnewOther?: string
}

export interface User extends UserProfile{
    registrationDate: string
    lastSignIn?: string
}