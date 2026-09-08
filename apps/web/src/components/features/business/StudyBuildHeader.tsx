import React from 'react';

import { Badge } from '@/components/ui/Badge';

type StudyBuildHeaderProps = {
  projectName?: string | null;
  sector?: string | null;
  market?: string | null;
  modelLabel: string;
  studyLabel: string;
  completedCount: number;
  totalSteps: number;
  progress: number;
  currentStepNumber: number;
  currentStepLabel: string;
  currentStepPrefix?: string;
  currentStepTotal?: number;
  children?: React.ReactNode;
};

export function StudyBuildHeader({
  projectName,
  sector,
  market,
  modelLabel,
  studyLabel,
  completedCount,
  totalSteps,
  progress,
  currentStepNumber,
  currentStepLabel,
  currentStepPrefix = 'الخطوة',
  currentStepTotal = totalSteps,
  children,
}: StudyBuildHeaderProps) {
  const safeProgress = Math.min(Math.max(progress, 0), 100);
  const context = [sector, market].filter((value) => value?.trim()).join(' · ');

  return (
    <section className="rounded-2xl border-0 bg-card p-3.5 shadow-2xs sm:p-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0 space-y-1.5 text-right">
          <h1 className="truncate text-lg font-black tracking-tight text-foreground sm:text-xl">
            {projectName?.trim() || 'مشروع بدون اسم'}
          </h1>
          <p className="truncate text-xs font-medium text-muted-foreground">
            {context || 'لم يتم تحديد القطاع والسوق بعد'}
          </p>
          <div className="flex flex-wrap items-center gap-2 pt-0.5">
            <Badge variant="secondary" className="border-0 bg-primary/10 px-2.5 py-0.5 text-[11px] font-bold text-primary">
              {modelLabel}
            </Badge>
            <span className="text-xs font-bold text-foreground">{studyLabel}</span>
          </div>
        </div>

        <div className="flex shrink-0 flex-col gap-1.5 text-xs font-bold text-foreground lg:min-w-[270px] lg:text-left">
          <div className="flex flex-wrap items-center gap-1.5 lg:justify-end">
            <span>نسبة الإنجاز:</span>
            <span className="text-primary">{safeProgress}%</span>
            <span className="text-muted-foreground">({completedCount} من {totalSteps})</span>
          </div>
          <div className="text-muted-foreground lg:text-left">
            {currentStepPrefix} {currentStepNumber} من {currentStepTotal}: {currentStepLabel}
          </div>
        </div>
      </div>

      {children}

      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-muted/50" aria-label={`نسبة الإنجاز ${safeProgress}%`}>
        <div
          className="h-full rounded-full bg-primary transition-all duration-300"
          style={{ width: `${safeProgress}%` }}
        />
      </div>
    </section>
  );
}
