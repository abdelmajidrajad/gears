import type { Testimonial } from '../schema'

export const TESTIMONIALS: Testimonial[] = [
    {
        id: 'tst-1',
        name: 'نورة الحربي',
        courseTitle: 'Foundations of Knowledge',
        courseTitleAr: 'أسس المعرفة ومناهج التعلم',
        quote: 'غيّرت هذه الدورة مسيرتي العلمية بالكامل. المحتوى منظّم والمجتمع داعم.',
        quoteAr: 'غيّرت هذه الدورة مسيرتي العلمية بالكامل. المحتوى منظّم والمجتمع داعم.',
        avatarGradient: ['#6EC1E4', 'var(--grad-accent-hover)'],
    },
    {
        id: 'tst-2',
        name: 'عبدالرحمن السبيعي',
        courseTitle: 'Quranic Sciences Track',
        courseTitleAr: 'مسار علوم القرآن',
        quote: 'أفضل دورة منهجية حضرتها. الشرح واضح والتطبيقات عملية.',
        quoteAr: 'أفضل دورة منهجية حضرتها. الشرح واضح والتطبيقات عملية.',
        avatarGradient: ['#22205F', 'var(--grad-accent)'],
    },
    {
        id: 'tst-3',
        name: 'هند القحطاني',
        courseTitle: 'Research Methods for Students',
        courseTitleAr: 'مناهج البحث للطلاب',
        quote: 'ساعدتني في إعداد رسالتي بكفاءة. أنصح بها كل طالب جاد.',
        quoteAr: 'ساعدتني في إعداد رسالتي بكفاءة. أنصح بها كل طالب جاد.',
        avatarGradient: ['#FFBC7D', 'var(--grad-accent-hover)'],
    },
    {
        id: 'tst-4',
        name: 'فيصل الزهراني',
        courseTitle: 'Leadership Foundations',
        courseTitleAr: 'أسس القيادة',
        quote: 'محتوى متجدد وله أثر حقيقي في طريقة إداري لفريقي.',
        quoteAr: 'محتوى متجدد وله أثر حقيقي في طريقة إداري لفريقي.',
        avatarGradient: ['var(--grad-accent-soft)', 'var(--grad-accent-hover)'],
    },
]