import React from 'react';
import { CheckCircle2, CreditCard, LayoutDashboard, ShieldCheck } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { useAuthModal } from '@/features/auth/AuthModalContext';
import { useAuth } from '@/features/auth/AuthContext';

interface PricingPlansProps {
  setActiveTab?: (tab: string) => void;
}

const FEATURES = [
  'مشاريع ودراسات جدوى غير محدودة',
  'كامل أدوات بناء نموذج العمل والتحليل المالي',
  'أدوات الذكاء الاصطناعي والتقييم الاستثماري',
  'مشاركة المشاريع عبر روابط تفاعلية',
  'الوصول إلى مكتبة المشاريع والبيانات',
];

export const PricingPlans: React.FC<PricingPlansProps> = ({ setActiveTab }) => {
  const { user } = useAuth();
  const { openAuthModal } = useAuthModal();

  return (
    <div className="w-full space-y-8 pb-24 text-right text-foreground" dir="rtl">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Badge className="border-0 bg-primary/10 text-xs font-black text-primary">عرض واحد فقط</Badge>
          <h1 className="mt-2 text-2xl font-black tracking-tight">الاشتراك والفوترة</h1>
          <p className="mt-1 text-sm text-muted-foreground">كل مزايا المنصة متاحة بدفعة واحدة ثابتة قدرها 99 دولاراً مدى الحياة.</p>
        </div>
        {setActiveTab && (
          <Button variant="outline" size="sm" className="gap-2 border-0 shadow-2xs" onClick={() => setActiveTab('customer-dashboard')}>
            <LayoutDashboard className="size-4" />
            العودة لحسابي
          </Button>
        )}
      </div>

      <Card className="mx-auto max-w-4xl border-0 bg-card p-6 shadow-2xs sm:p-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="flex size-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                <CreditCard className="size-6" />
              </div>
              <div>
                <h2 className="text-xl font-black">الخطة الموحدة</h2>
                <p className="text-xs font-bold text-muted-foreground">لا توجد باقات أو فروقات في المزايا</p>
              </div>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {FEATURES.map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-sm font-medium">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-500" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-[220px] rounded-3xl bg-muted/50 p-6 text-center shadow-2xs">
            <p className="text-xs font-bold text-muted-foreground">السعر الثابت</p>
            <p className="mt-1 text-5xl font-black" dir="ltr">$99</p>
            <p className="text-xs font-bold text-muted-foreground">دفعة واحدة · وصول مدى الحياة</p>
            <Button
              className="mt-5 w-full border-0 font-black shadow-2xs"
              onClick={() => !user && openAuthModal('register')}
              disabled={Boolean(user)}
            >
              {user ? 'وصولك الحالي مفعّل' : 'ابدأ الآن بـ $99'}
            </Button>
          </div>
        </div>
      </Card>

      <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-center gap-3 rounded-2xl bg-muted/30 p-4 text-xs font-bold text-muted-foreground shadow-2xs">
        <ShieldCheck className="size-4 text-emerald-600" />
        <span>سعر واحد ثابت بالدولار</span>
        <span aria-hidden="true">•</span>
        <span>مشاريع غير محدودة</span>
        <span aria-hidden="true">•</span>
        <span>لا رسوم إضافية</span>
      </div>
    </div>
  );
};
