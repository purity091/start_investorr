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
  version: 'v2.8.0',
  date: '01 سبتمبر 2026',
  title: 'خطة إطلاق مرتبطة بالمشروع وتحكم احترافي في التنفيذ',
  summary: 'تحويل خطة أول 90 يوماً إلى مساحة تنفيذ مستقلة لكل مشروع، قابلة للاستعادة بعد تحديث الصفحة، مع توسعة سنوية وتحكم أكثر مرونة في Kanban.',
  announcement: 'خطة إطلاق مرتبطة بالمشروع وتحكم احترافي في التنفيذ — الآن ضمن الإصدار الجديد.',
};
