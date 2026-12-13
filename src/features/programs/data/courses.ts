import type { Course } from '../types'

export const COURSES: Course[] = [
    // ===== gheras-sharia (flagship) =====
    {
        id: 'crs-gheras-sharia-usul',
        slug: 'usul-al-fiqh',
        programId: 'prog-1',
        titleAr: 'أصول الفقه — مدخل إلى علم الاستدلال',
        titleEn: 'Foundations of Jurisprudence',
        descriptionAr:
            'مدخل منهجي إلى علم أصول الفقه يتناول الأدلة الشرعية وطرق الاستدلال وأصول الاجتهاد على منهج أهل السنة والجماعة.',
        descriptionEn:
            'A systematic introduction to the principles of Islamic jurisprudence covering evidences, reasoning methods, and ijtihad methodology.',
        instructorAr: 'الشيخ عبد الرحمن الفقيه',
        level: 'intermediate',
        thumb: ['#6EC1E4', '#22205F'],
        createdAt: '2024-09-01',
    },
    {
        id: 'crs-gheras-sharia-tafsir',
        slug: 'ulum-al-tafsir',
        programId: 'prog-1',
        titleAr: 'علوم التفسير ومناهج المفسّرين',
        titleEn: 'Quranic Exegesis Sciences',
        descriptionAr:
            'دراسة لعلوم القرآن وأصول التفسير، ومناهج كبار المفسّرين في التعامل مع النص القرآني.',
        descriptionEn:
            'Study of Quranic sciences, principles of tafsir, and the methodologies of major exegetes.',
        instructorAr: 'د. محمد بن صالح',
        level: 'advanced',
        thumb: ['#22205F', '#6EC1E4'],
        createdAt: '2024-09-10',
    },
    {
        id: 'crs-gheras-sharia-hadith',
        slug: 'mustalah-al-hadith',
        programId: 'prog-1',
        titleAr: 'مصطلح الحديث — مدخل إلى علم الجرح والتعديل',
        titleEn: 'Hadith Terminology',
        descriptionAr:
            'تمهيد لعلم مصطلح الحديث يشمل الرواية والدراية، وأنواع الحديث من حيث القبول والرد، ومراتب الجرح والتعديل.',
        descriptionEn:
            'Foundations of hadith sciences covering transmission, classification, and criticism methodologies.',
        instructorAr: 'الشيخ يوسف العاملي',
        level: 'beginner',
        thumb: ['var(--grad-accent-hover)', '#6EC1E4'],
        createdAt: '2024-09-15',
    },
    {
        id: 'crs-gheras-sharia-aqidah',
        slug: 'al-aqidah-al-wasatiyyah',
        programId: 'prog-1',
        titleAr: 'العقيدة الوسطية',
        titleEn: 'The Middle Creed',
        descriptionAr:
            'شرح لأهم مسائل العقيدة الإسلامية بأسلوب وسطي، مع ردّ أبرز الشبهات العقدية.',
        descriptionEn:
            'Explanation of core Islamic creed topics using a balanced methodology and addressing common misconceptions.',
        instructorAr: 'الشيخ أحمد النجار',
        level: 'beginner',
        thumb: ['#22205F', '#22205F'],
        createdAt: '2024-09-20',
    },

    // ===== malaka =====
    {
        id: 'crs-malaka-fiqh',
        slug: 'fiqh-al-nisa',
        programId: 'prog-2',
        titleAr: 'فقه الأسرة المسلمة',
        titleEn: 'Family Jurisprudence',
        descriptionAr:
            'مسائل فقهية معاصرة تختص بالأسرة المسلمة: النكاح، الحقوق الزوجية، النفقة، والطلاق.',
        descriptionEn:
            'Contemporary fiqh topics specific to Muslim families: marriage, spousal rights, support, and divorce.',
        instructorAr: 'د. فاطمة الزهراء',
        level: 'intermediate',
        thumb: ['#22205F', 'var(--grad-accent)'],
        createdAt: '2024-10-02',
    },
    {
        id: 'crs-malaka-tarbiyah',
        slug: 'tarbiyyat-al-bnat',
        programId: 'prog-2',
        titleAr: 'تربية البنات في ضوء الكتاب والسنة',
        titleEn: 'Raising Daughters',
        descriptionAr:
            'منهج تربوي متكامل لتربية البنات مستمد من نصوص الكتاب والسنة وقصص السلف الصالح.',
        descriptionEn:
            'A comprehensive framework for raising daughters drawn from the Quran, Sunnah, and righteous predecessors.',
        instructorAr: 'الأستاذة أم سلمة',
        level: 'beginner',
        thumb: ['var(--grad-accent)', '#22205F'],
        createdAt: '2024-10-08',
    },

    // ===== awiah-ilm =====
    {
        id: 'crs-awiah-quran',
        slug: 'quran-al-atfal',
        programId: 'prog-3',
        titleAr: 'رحلة مع القرآن للأطفال',
        titleEn: 'A Journey with the Quran',
        descriptionAr:
            'برنامج تأسيسي لتعليم الأطفال حفظ القرآن وفهم معانيه بأسلوب قصصي تفاعلي ممتع.',
        descriptionEn:
            'A foundational program for teaching children Quran memorization and understanding.',
        instructorAr: 'فريق التربية',
        level: 'beginner',
        thumb: ['var(--grad-accent-hover)', '#6EC1E4'],
        createdAt: '2024-10-05',
    },
    {
        id: 'crs-awiah-akhlaq',
        slug: 'akhlaq-al-atfal',
        programId: 'prog-3',
        titleAr: 'الأخلاق والآداب الإسلامية للأطفال',
        titleEn: 'Islamic Ethics for Children',
        descriptionAr:
            'دروس مبسطة في آداب الإسلام للأطفال من خلال القصص والمواقف اليومية.',
        descriptionEn:
            'Simplified lessons on Islamic manners for children through stories and daily scenarios.',
        instructorAr: 'الأستاذ بلال',
        level: 'beginner',
        thumb: ['#6EC1E4', 'var(--grad-accent-hover)'],
        createdAt: '2024-10-12',
    },

    // ===== watazawadoo (flagship) =====
    {
        id: 'crs-watazawadoo-mujtama',
        slug: 'al-mujtama-wa-al-fard',
        programId: 'prog-4',
        titleAr: 'المجتمع ودور الفرد',
        titleEn: 'Society and the Individual',
        descriptionAr:
            'سلسلة محاضرات قصيرة في المسؤولية الفردية وأثرها في بناء المجتمع المسلم.',
        descriptionEn:
            'A short lecture series on individual responsibility and its impact on Muslim society.',
        instructorAr: 'أكاديمية غراس العلم',
        level: 'beginner',
        thumb: ['#FFBC7D', '#FFBC7D'],
        createdAt: '2024-09-25',
    },
    {
        id: 'crs-watazawadoo-tajwid',
        slug: 'tajwid-al-mufredat',
        programId: 'prog-4',
        titleAr: 'تعلم التجويد — المفردات',
        titleEn: 'Tajwid Foundations',
        descriptionAr:
            'دروس قصيرة في أحكام التجويد الأساسية لتلاوة القرآن تتيح متابعتها أسبوعياً.',
        descriptionEn:
            'Short lessons on essential tajwid rules for Quran recitation, updated weekly.',
        instructorAr: 'الشيخ ناصر القرني',
        level: 'beginner',
        thumb: ['#FFBC7D', '#FFBC7D'],
        createdAt: '2024-09-28',
    },
    {
        id: 'crs-watazawadoo-fiqh-ibadat',
        slug: 'fiqh-al-ibadat',
        programId: 'prog-4',
        titleAr: 'فقه العبادات — الطهارة والصلاة',
        titleEn: 'Worship Jurisprudence',
        descriptionAr:
            'فقه مختصر في أحكام الطهارة والصلاة على المذاهب الفقهية المعتبرة مع التركيز على الفتوى العملية.',
        descriptionEn:
            'Concise fiqh on purification and prayer covering major schools and contemporary applications.',
        instructorAr: 'الشيخ سامي الماضي',
        level: 'intermediate',
        thumb: ['#FFBC7D', 'var(--grad-accent-hover)'],
        createdAt: '2024-10-01',
    },

    // ===== himam =====
    {
        id: 'crs-himam-quwwat',
        slug: 'quwwat-al-himam',
        programId: 'prog-5',
        titleAr: 'قوة الهمة في طلب العلم',
        titleEn: 'Strength of Ambition',
        descriptionAr:
            'محاضرات ملهمة في بناء الهمة والتحفيز على الجد والاجتهاد في طلب العلم الشرعي.',
        descriptionEn:
            'Inspirational talks on building determination and motivation for pursuing sacred knowledge.',
        instructorAr: 'الشيخ محمد صالح',
        level: 'beginner',
        thumb: ['var(--grad-accent-hover)', '#FFBC7D'],
        createdAt: '2024-10-03',
    },
    {
        id: 'crs-himam-qusas',
        slug: 'qusas-al-salaf',
        programId: 'prog-5',
        titleAr: 'قصص السلف في تحصيل العلم',
        titleEn: 'Stories of the Predecessors',
        descriptionAr:
            'محطات مختارة من حياة علماء السلف في تحصيل العلم والصبر على طلبه.',
        descriptionEn:
            'Selected episodes from the lives of the righteous predecessors in seeking knowledge.',
        instructorAr: 'أكاديمية غراس العلم',
        level: 'beginner',
        thumb: ['#FFBC7D', 'var(--grad-accent-hover)'],
        createdAt: '2024-10-06',
    },

    // ===== ghiras-girls =====
    {
        id: 'crs-ghiras-girls-skills',
        slug: 'maharir-al-hayat',
        programId: 'prog-6',
        titleAr: 'مهارات الحياة للمرأة المسلمة',
        titleEn: 'Life Skills',
        descriptionAr:
            'دروس تطويرية في المهارات الحياتية للمرأة المسلمة: إدارة الوقت، التواصل، والتوازن بين الأدوار.',
        descriptionEn:
            'Life-skill development for Muslim women: time management, communication, and work-life balance.',
        instructorAr: 'الأستاذة لمياء',
        level: 'beginner',
        thumb: ['var(--grad-accent-soft)', 'var(--grad-accent-hover)'],
        createdAt: '2024-10-04',
    },
    {
        id: 'crs-ghiras-girls-thaqafa',
        slug: 'thaqafa-islamiyya',
        programId: 'prog-6',
        titleAr: 'الثقافة الإسلامية المعاصرة',
        titleEn: 'Contemporary Islamic Culture',
        descriptionAr:
            'قراءات نقدية في الثقافة المعاصرة وموقع المرأة المسلمة فيها.',
        descriptionEn:
            'Critical readings on contemporary culture and the place of Muslim women in it.',
        instructorAr: 'أكاديمية غراس العلم',
        level: 'intermediate',
        thumb: ['var(--grad-accent-hover)', 'var(--grad-accent-soft)'],
        createdAt: '2024-10-07',
    },

    // ===== madarij-ilm =====
    {
        id: 'crs-madarij-manhaj',
        slug: 'manhaj-uluw-al-himam',
        programId: 'prog-7',
        titleAr: 'منهج ذوي الهمم في طلب العلم',
        titleEn: 'Methodology of the Ambitious',
        descriptionAr:
            'استعراض لمناهج كبار العلماء في طلب العلم ومقارنة تطبيقية بين مدارسهم.',
        descriptionEn:
            'A survey of the methodologies of major scholars and a practical comparison between their schools.',
        instructorAr: 'الشيخ خالد الراشد',
        level: 'intermediate',
        thumb: ['#6EC1E4', '#22205F'],
        createdAt: '2024-10-09',
    },
    {
        id: 'crs-madarij-aalam',
        slug: 'aalam-al-ummah',
        programId: 'prog-7',
        titleAr: 'أعلام الأمة عبر التاريخ',
        titleEn: 'Great Scholars Across History',
        descriptionAr:
            'محطات مضيئة في حياة أبرز أعلام الأمة الإسلامية وإسهاماتهم في الحضارة.',
        descriptionEn:
            'Highlights from the lives of the greatest scholars of the Muslim ummah and their civilizational contributions.',
        instructorAr: 'أكاديمية غراس العلم',
        level: 'beginner',
        thumb: ['#22205F', '#6EC1E4'],
        createdAt: '2024-10-10',
    },

    // ===== mudarasa =====
    {
        id: 'crs-mudarasa-halaqat',
        slug: 'halaqat-al-mudarasa',
        programId: 'prog-8',
        titleAr: 'حلقات المدارسة الأسبوعية',
        titleEn: 'Weekly Study Circles',
        descriptionAr:
            'جلسات مدارسة تفاعلية يناقش فيها الطلاب موضوعات علمية مختارة بإشراف المحاضرين.',
        descriptionEn:
            'Interactive study sessions where students discuss selected scholarly topics under instructor supervision.',
        instructorAr: 'أكاديمية غراس العلم',
        level: 'intermediate',
        thumb: ['#22205F', '#6EC1E4'],
        createdAt: '2024-10-11',
    },
    {
        id: 'crs-mudarasa-nusus',
        slug: 'mudarasa-nusus',
        programId: 'prog-8',
        titleAr: 'مدارسة النصوص المختارة',
        titleEn: 'Selected Text Study',
        descriptionAr:
            'مدارسة تطبيقية لنصوص مختارة من كتب التراث مع حواشي توضيحية.',
        descriptionEn:
            'Applied study of selected classical texts with explanatory annotations.',
        instructorAr: 'أكاديمية غراس العلم',
        level: 'advanced',
        thumb: ['#6EC1E4', '#22205F'],
        createdAt: '2024-10-12',
    },

    // ===== riyad-aljannah =====
    {
        id: 'crs-riyad-usra',
        slug: 'al-usra-al-muslima',
        programId: 'prog-9',
        titleAr: 'الأسرة المسلمة وبناء البيت السعيد',
        titleEn: 'The Muslim Family',
        descriptionAr:
            'دروس تطبيقية في بناء بيت مسلم متماسك: الأدوار الزوجية، تربية الأبناء، وآداب الحياة الزوجية.',
        descriptionEn:
            'Practical lessons in building a cohesive Muslim home: spousal roles, parenting, and marital conduct.',
        instructorAr: 'الشيخ عبد الله السبيعي',
        level: 'beginner',
        thumb: ['#FFBC7D', '#FFBC7D'],
        createdAt: '2024-10-13',
    },
    {
        id: 'crs-riyad-atfal',
        slug: 'tarbiyat-al-atfal',
        programId: 'prog-9',
        titleAr: 'تربية الأبناء على الفطرة',
        titleEn: 'Raising Children on Fitra',
        descriptionAr:
            'منهج تربوي عملي لتربية الأبناء في مراحلهم العمرية المختلفة على منهج الإسلام.',
        descriptionEn:
            'A practical framework for raising children across developmental stages in line with Islam.',
        instructorAr: 'الأستاذة منال',
        level: 'intermediate',
        thumb: ['#FFBC7D', '#FFBC7D'],
        createdAt: '2024-10-14',
    },

    // ===== turath =====
    {
        id: 'crs-turath-mukhtasarat',
        slug: 'mukhtasarat-al-turath',
        programId: 'prog-10',
        titleAr: 'مختارات من كتب التراث',
        titleEn: 'Heritage Selections',
        descriptionAr:
            'قراءات موجزة لأمهات كتب التراث الإسلامي مع تقديم معاصر وشروحات مبسطة.',
        descriptionEn:
            'Brief readings of seminal Islamic heritage works with contemporary introductions and simplified commentary.',
        instructorAr: 'الشيخ عبد العزيز آل الشيخ',
        level: 'advanced',
        thumb: ['#2A2970', 'var(--grad-accent)'],
        createdAt: '2024-10-15',
    },
    {
        id: 'crs-turath-usul',
        slug: 'usul-al-turath',
        programId: 'prog-10',
        titleAr: 'أصول التعامل مع كتب التراث',
        titleEn: 'Approaches to Heritage Texts',
        descriptionAr:
            'منهجية علمية لقراءة كتب التراث: التصنيف، التخريج، والمصطلحات.',
        descriptionEn:
            'A scientific methodology for reading classical heritage: classification, citation, and terminology.',
        instructorAr: 'أكاديمية غراس العلم',
        level: 'intermediate',
        thumb: ['var(--grad-accent)', '#2A2970'],
        createdAt: '2024-10-16',
    },

    // ===== amsiya =====
    {
        id: 'crs-amsiya-hiwar',
        slug: 'al-hiwar-wa-al-fikr',
        programId: 'prog-11',
        titleAr: 'الحوار وأثره في بناء الفكر',
        titleEn: 'Dialogue and Thought',
        descriptionAr:
            'أمسيات حوارية يناقش فيها المحاضرون والطلاب قضايا فكرية معاصرة.',
        descriptionEn:
            'Dialogue evenings where instructors and students discuss contemporary intellectual topics.',
        instructorAr: 'أكاديمية غراس العلم',
        level: 'intermediate',
        thumb: ['var(--grad-accent)', '#22205F'],
        createdAt: '2024-10-17',
    },
    {
        id: 'crs-amsiya-thaqafiyya',
        slug: 'amsiya-thaqafiyya',
        programId: 'prog-11',
        titleAr: 'أمسيات ثقافية مختارة',
        titleEn: 'Cultural Evenings',
        descriptionAr:
            'أمسيات ثقافية تجمع بين الشعر والأدب والفكر الإسلامي في لقاءات حوارية.',
        descriptionEn:
            'Cultural evenings combining literature, poetry, and Islamic thought in dialogue settings.',
        instructorAr: 'أكاديمية غراس العلم',
        level: 'beginner',
        thumb: ['#22205F', 'var(--grad-accent)'],
        createdAt: '2024-10-18',
    },
]