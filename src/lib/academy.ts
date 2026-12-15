/**
 * Canonical, PDF-sourced copy for the academy's identity and supervisor.
 *
 * Single source of truth: these strings are quoted verbatim from the official
 * profile document («الملف التّعريفيّ | أكاديميّة غراس العلم») and are rendered
 * by the landing, about, supervisor and auth features. Changing a value here
 * updates every consumer, so the site cannot drift into two versions of the
 * same official statement.
 */

/** Academy name as printed in the profile document. */
export const ACADEMY_NAME = 'أكاديميَّة غراس العلم'

/** The academy's full designation (profile, p.3). */
export const ACADEMY_IDENTITY = 'أكاديميَّة غراس العلم لدراسة العلوم الشَّرعيَّة'

/** Tagline printed on the cover (profile, p.1) and in every page footer. */
export const ACADEMY_TAGLINE = 'طَريقُك نحو علمٍ شرعيٍّ راسٍخ'

/** Mission statement (profile, p.5). */
export const ACADEMY_MISSION =
    'بناء جيلٍ مسلم علميٍّ رشيدٍ، برؤيةٍ شاملةٍ تنطلق من تراث العلماء الرَّاسخين، وتجارب الدُّعاة المخلصين، وترتبط بواقعنا المعاصر؛ ليبقى هذا الدِّين حيًّا نابضًا في حياة الأمَّة المسلمة.'

/** Vision statement (profile, p.4). */
export const ACADEMY_VISION =
    'تطمح أكاديميَّة غراس العلم لدراسة العلوم الشَّرعيَّة للوصول إلى العديد من الأهداف وتحقيق العديد من الرُّؤى.'

/** The general supervisor of the academy (profile, p.30). */
export const SUPERVISOR_NAME = 'د. إبراهيم رفيق الطَّويل'

/** Birth year as printed in the profile document (p.30), in Arabic-Indic digits. */
export const SUPERVISOR_BIRTH_PERIOD = '١٤١١هـ — ١٩٩١م'

/** Short factual bio of the supervisor (profile, p.30). */
export const SUPERVISOR_SUMMARY =
    `${SUPERVISOR_NAME}، المشرف العام على أكاديميَّة غراس العلم. مواليد عمّان عام ${SUPERVISOR_BIRTH_PERIOD}، وأتمّ حفظ كتاب الله في التّاسعة من عمره على يد والده. درس الثّانوية العامّة 96.7%، وتخرّج من كليّة الفقه وأصوله في الجامعة الإسلاميَّة بالمدينة المنورَّة بتقدير امتياز مع مرتبة الشّرف الأولى، ثمَّ عاد إلى الأردن وأتمَّ الدِّراسات العليا من الماجستير والدُّكتوراه في قسم الفقه وأصوله.`
