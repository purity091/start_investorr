import React from 'react';
import { PublicLayout } from '@/components/layout/PublicLayout';
import { PricingPlansGallery } from '@/components/views/PricingPlansGallery';
import { createMetadata } from '@/lib/seo';

export const metadata = createMetadata({
  title: 'سعر منصة خطة الموحد - 99 دولاراً',
  description: 'احصل على كامل مزايا منصة خطة لبناء دراسات الجدوى ونماذج العمل والتحليلات المالية مقابل 99 دولاراً دفعة واحدة.',
  path: '/pricing',
  keywords: ['سعر دراسة جدوى', 'سعر منصة خطة', '99 دولار', 'تكلفة دراسة جدوى', 'منصة خطة'],
});

export default function PricingPage() {
  return (
    <PublicLayout>
      <PricingPlansGallery />
    </PublicLayout>
  );
}
