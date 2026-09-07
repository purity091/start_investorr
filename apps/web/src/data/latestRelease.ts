export interface LatestRelease {
  version: string;
  date: string;
  title: string;
  summary: string;
  announcement: string;
}

/**
 * Single source of truth for the current product release.
 * Keep this metadata aligned with the newest entry in the changelog.
 */
export const latestRelease: LatestRelease = {
  version: 'v3.0.0',
  date: '07 سبتمبر 2026',
  title: 'الإطلاق العام لمنصة «خطة»: من الفكرة إلى التنفيذ في مساحة واحدة',
  summary: 'إطلاق النسخة العامة الجديدة من «خطة» بتجربة متكاملة لاكتشاف الفرص، وبناء دراسات الجدوى ونماذج العمل، وقراءة النتائج، وتحويل القرار إلى خطة تنفيذ، مع وصول كامل مدى الحياة مقابل دفعة واحدة واضحة قدرها 99 دولاراً.',
  announcement: 'الإطلاق العام لمنصة «خطة» — وصول كامل مدى الحياة بـ $99، الآن ضمن الإصدار الجديد.',
};
