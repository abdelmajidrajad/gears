export type PolicyBlock =
    | { kind: 'paragraph'; text: string }
    | { kind: 'list'; items: string[] }
    | { kind: 'subheading'; text: string }
    | { kind: 'note'; text: string }

export type PolicySection = {
    id: string
    title: string
    blocks: PolicyBlock[]
}

export type PolicyContact = {
    label: string
    email: string
    note?: string
}

export type PolicyMeta = {
    title: string
    lastUpdated: string
    intro: string
    organization: string
}

export type PolicyUi = {
    onThisPage: string
    backToHome: string
    tocHint: string
    contactHeading: string
    responseTime: string
}

export type PrivacyPolicyContent = {
    meta: PolicyMeta
    ui: PolicyUi
    sections: PolicySection[]
    contact: {
        email: string
        details: PolicyContact[]
    }
}