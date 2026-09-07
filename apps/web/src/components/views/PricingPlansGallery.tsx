"use client";

import React from 'react';
import { CheckCircle2, ArrowLeft, ShieldCheck, Sparkles } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { useAuthModal } from '@/features/auth/AuthModalContext';
import { useAuth } from '@/features/auth/AuthContext';
import { getSubscriptionPlan } from '@/lib/subscriptionPlans';

const FEATURES = [
  'وصول كامل إلى أدوات بناء المشاريع ودراسات الجدوى',
  'مشاريع ودراسات جدوى غير محدودة',
  'أدوات التحليل المالي والذكاء الاصطناعي المتقدمة',
  'تصفح قاعدة بيانات الشركات والمشاريع الناجحة',
  'مشاركة المشاريع عبر روابط تفاعلية',
  'دعم وتحديثات المنصة ضمن الاشتراك',
];

const FAQS = [
  ['هل توجد باقات أو مستويات مختلفة؟', 'لا. المنصة تعمل بعرض واحد فقط: 99 دولاراً تُدفع مرة واحدة، مع جميع المزايا المتاحة دون فروقات بين المستخدمين.'],
  ['هل السعر ثابت؟', 'نعم. السعر هو 99 دولاراً دفعة واحدة، ولا توجد أسعار بالريال أو خطط دورية أو إضافات مدفوعة داخل المنصة.'],
  ['هل توجد رسوم تجديد؟', 'لا. ادفع 99 دولاراً مرة واحدة واحصل على وصول كامل مدى الحياة دون رسوم تجديد.'],
];

export const PricingPlansGallery: React.FC = () => {
  const { openAuthModal } = useAuthModal();
  const { user, profile } = useAuth();
  const offer = getSubscriptionPlan(profile?.subscription_plan);

  return (
    <main className="w-full bg-background px-4 py-10 text-right text-foreground sm:px-6 lg:py-16" dir="rtl">
      <section className="mx-auto max-w-5xl space-y-8">
        <div className="mx-auto max-w-3xl space-y-4 text-center">
          <Badge className="border-0 bg-primary/10 px-3 py-1 text-xs font-black text-primary">
            تسعير واضح وبسيط
          </Badge>
          <h1 className="text-3xl font-black tracking-tight sm:text-5xl">كل المنصة بسعر واحد</h1>
          <p className="text-sm leading-7 text-muted-foreground sm:text-base">
            لا مقارنة بين باقات ولا حدود مخفية. احصل على تجربة المنصة كاملة بدفعة واحدة ثابتة قدرها 99 دولاراً.
          </p>
        </div>

        <Card className="mx-auto max-w-3xl border-0 bg-card p-6 shadow-2xs sm:p-10">
          <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex size-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-2xs">
                  <Sparkles className="size-6" />
                </div>
                <div>
                  <h2 className="text-2xl font-black">الخطة الموحدة</h2>
                  <p className="text-xs font-bold text-muted-foreground">كل المزايا. دفعة واحدة. بدون باقات.</p>
                </div>
              </div>
              <ul className="grid gap-3 text-sm font-medium sm:grid-cols-2">
                {FEATURES.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-500" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="min-w-[190px] rounded-3xl bg-muted/50 p-5 text-center shadow-2xs">
              <p className="text-xs font-bold text-muted-foreground">دفعة واحدة</p>
              <p className="mt-1 text-5xl font-black tracking-tight" dir="ltr">$99</p>
              <p className="mt-1 text-xs font-bold text-muted-foreground">وصول كامل مدى الحياة</p>
              <Button
                className="mt-5 w-full gap-2 border-0 font-black shadow-2xs"
                onClick={() => (user ? undefined : openAuthModal('register'))}
                disabled={Boolean(user)}
              >
                {user ? 'وصولك الحالي مفعّل' : 'ابدأ الآن بـ $99'}
                {!user && <ArrowLeft className="size-4" />}
              </Button>
            </div>
          </div>
        </Card>

        <div className="flex flex-wrap items-center justify-center gap-4 rounded-2xl bg-muted/30 p-4 text-xs font-bold text-muted-foreground shadow-2xs">
          <span className="flex items-center gap-2 text-foreground">
            <ShieldCheck className="size-4 text-emerald-600" />
            دفع آمن وحماية للبيانات
          </span>
          <span aria-hidden="true">•</span>
          <span>لا توجد رسوم إضافية أو خطط مخفية</span>
          <span aria-hidden="true">•</span>
          <span>{offer.projectLimitLabel}</span>
        </div>

        <section className="mx-auto max-w-3xl space-y-3">
          <h2 className="text-center text-xl font-black">أسئلة شائعة عن السعر</h2>
          {FAQS.map(([question, answer]) => (
            <details key={question} className="rounded-2xl bg-card p-4 shadow-2xs">
              <summary className="cursor-pointer text-sm font-black">{question}</summary>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{answer}</p>
            </details>
          ))}
        </section>
      </section>
    </main>
  );
};
