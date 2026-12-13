import type { Category } from '../schema'

export const CATEGORIES: Category[] = [
    {
        id: 'cat-professional',
        name: 'Professional Certificates',
        nameAr: 'مهنية',
        icon: 'GraduationCap',
        courseCount: 12,
        description:
            'برامج معتمدة تهدف إلى تطوير المهارات العملية وتأهيل الدعاة والمعلمين لسوق العمل الخيري والشرعي.',
        gradient: ['#FFBC7D', 'var(--grad-accent-hover)'],
    },
    {
        id: 'cat-specialized',
        name: 'Specialized Tracks',
        nameAr: 'متخصصة',
        icon: 'BookMarked',
        courseCount: 18,
        description:
            'مسارات علمية دقيقة تتيح لطلاب العلم التعمق في فروع محددة من العلوم الشرعية وتأصيلها.',
        gradient: ['#22205F', 'var(--grad-accent)'],
    },
    {
        id: 'cat-public',
        name: 'Public Programs',
        nameAr: 'للعوام',
        icon: 'Globe2',
        courseCount: 24,
        description:
            'دورات ميسرة ومبسطة تناسب كافة أفراد المجتمع لتعلم ما لا يسع المسلم جهله من أمور دينه.',
        gradient: ['#6EC1E4', 'var(--grad-accent-hover)'],
    },
    {
        id: 'cat-youth',
        name: 'Youth Track',
        nameAr: 'للناشئة',
        icon: 'Sparkles',
        courseCount: 14,
        description:
            'برامج تربوية وعلمية مصممة خصيصاً لبناء جيل واعد يعتز بقيمه الإسلامية وأخلاقه الحميدة.',
        gradient: ['#2A2970', '#22205F'],
    },
    {
        id: 'cat-research',
        name: 'Research & Methods',
        nameAr: 'للباحثين',
        icon: 'Microscope',
        courseCount: 9,
        description:
            'أدوات ومناهج متقدمة لدعم الباحثين وتطوير قدراتهم في مجال الدراسات الإسلامية والتحقيق العلمي.',
        gradient: ['var(--grad-deep)', 'var(--grad-accent-soft)'],
    },
    {
        id: 'cat-academic',
        name: 'Academic Studies',
        nameAr: 'أكاديمية',
        icon: 'Library',
        courseCount: 16,
        description:
            'برامج تأصيلية شاملة مبنية وفق أحدث المعايير الأكاديمية لطالبي العلم الشرعي المنهجي.',
        gradient: ['#22205F', '#322F7E'],
    },
]