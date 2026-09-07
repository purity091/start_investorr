/**
 * The platform has one public offer only: $99 paid once for lifetime access.
 * The single internal value is intentionally neutral so the old tier model
 * cannot leak into new profiles, metadata, or application logic.
 */
export const SUBSCRIPTION_PLAN_IDS = ['all_access'] as const;

export type SubscriptionPlanId = (typeof SUBSCRIPTION_PLAN_IDS)[number];
export type ProjectLimit = number | null;

export type SubscriptionPlan = {
  id: SubscriptionPlanId;
  name: string;
  shortName: string;
  projectLimit: ProjectLimit;
  projectLimitLabel: string;
  description: string;
  priceUsd: number;
};

export const DEFAULT_SUBSCRIPTION_PLAN_ID: SubscriptionPlanId = 'all_access';

export const SUBSCRIPTION_PLANS: Record<SubscriptionPlanId, SubscriptionPlan> = {
  all_access: {
    id: DEFAULT_SUBSCRIPTION_PLAN_ID,
    name: 'الوصول الكامل',
    shortName: 'الوصول الكامل',
    projectLimit: null,
    projectLimitLabel: 'مشاريع غير محدودة',
    description: 'كل أدوات المنصة ومزاياها مقابل دفعة واحدة واضحة دون مستويات أو إضافات مخفية.',
    priceUsd: 99,
  },
};

export const isSubscriptionPlanId = (value: unknown): value is SubscriptionPlanId =>
  value === DEFAULT_SUBSCRIPTION_PLAN_ID;

export const normalizeSubscriptionPlanId = (value: unknown): SubscriptionPlanId =>
  isSubscriptionPlanId(value) ? value : DEFAULT_SUBSCRIPTION_PLAN_ID;

export const getSubscriptionPlan = (value?: unknown) => {
  void value;
  return SUBSCRIPTION_PLANS[DEFAULT_SUBSCRIPTION_PLAN_ID];
};
