import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Building2,
  Calculator,
  Check,
  CheckCircle2,
  Compass,
  Edit3,
  FileText,
  FolderKanban,
  Globe,
  Heart,
  LayoutGrid,
  Lightbulb,
  ListChecks,
  Palette,
  Rocket,
  Search,
  Target,
  Zap,
} from 'lucide-react';

import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { cn } from '@/lib/utils';
import { useProjectWorkspace } from './ProjectWorkspaceContext';
import type { WorkspaceJourneyStage } from '@/types';
import { getFinancialCalculatorProjectPath, getFirst90DaysProjectPath } from '@/utils/routes';

const STAGES: Array<{ id: WorkspaceJourneyStage; label: string }> = [
  { id: 'discovery', label: 'اكتشاف' },
  { id: 'analysis', label: 'تحليل' },
  { id: 'decision', label: 'قرار' },
  { id: 'planning', label: 'تخطيط' },
  { id: 'execution', label: 'تنفيذ' },
];

const STAGE_DETAILS: Record<WorkspaceJourneyStage, { title: string; description: string }> = {
  discovery: {
    title: 'أنت في مرحلة اكتشاف الفرصة',
    description: 'ثبّت القطاع والمشكلة والعميل قبل الانتقال إلى بناء الدراسة.',
  },
  analysis: {
    title: 'أنت في مرحلة تحليل الفكرة',
    description: 'اجمع الأدلة السوقية وحدد الفجوة التي سيعالجها مشروعك.',
  },
  decision: {
    title: 'أنت في مرحلة اتخاذ القرار',
    description: 'راجع الجدوى والفجوات وحدد ما يجب اختباره قبل الالتزام بالتنفيذ.',
  },
  planning: {
    title: 'أنت في مرحلة تجهيز الخطة',
    description: 'حوّل نتائج الدراسة إلى خطة واضحة بمهام ومسؤوليات قابلة للمتابعة.',
  },
  execution: {
    title: 'أنت في مرحلة تنفيذ المشروع',
    description: 'المطلوب الآن إغلاق أول مهمة تنفيذية وقياس أثرها على أرض الواقع.',
  },
};

type WorkspaceNavItem = {
  tab: string;
  label: string;
  icon: React.ElementType;
};

type WorkspaceNavGroup = {
  title: string;
  icon: React.ElementType;
  items: WorkspaceNavItem[];
};

const NAV_GROUPS: WorkspaceNavGroup[] = [
  {
    title: 'الوصول السريع',
    icon: FolderKanban,
    items: [
      { tab: 'my-plans', label: 'مشاريعي', icon: FolderKanban },
      { tab: 'saved-market-items', label: 'المحفوظات', icon: ListChecks },
    ],
  },
  {
    title: 'أفكار مشاريع',
    icon: Lightbulb,
    items: [
      { tab: 'project-ideas', label: 'كل الأفكار', icon: Lightbulb },
      { tab: 'proven-projects', label: 'أفكار ناجحة', icon: CheckCircle2 },
      { tab: 'saas-ideas', label: 'أفكار SaaS', icon: Zap },
      { tab: 'market-discovery', label: 'استكشاف السوق', icon: Search },
    ],
  },
  {
    title: 'بناء دراسة جدوى مشروع',
    icon: FileText,
    items: [
      { tab: 'new-plan-family', label: 'النموذج السهل', icon: Heart },
      { tab: 'new-plan-pro', label: 'النموذج الاحترافي', icon: Zap },
      { tab: 'new-plan-mit24', label: 'MIT 24 Steps', icon: Rocket },
      { tab: 'new-plan-bmc', label: 'نموذج العمل BMC', icon: LayoutGrid },
      { tab: 'new-plan-lean', label: 'Lean Startup', icon: Compass },
    ],
  },
  {
    title: 'تنفيذ دراسة الجدوى',
    icon: Rocket,
    items: [
      { tab: 'editor', label: 'محرر دراسة الجدوى', icon: FileText },
      { tab: 'financial-calculator', label: 'حاسبة الأرباح والمؤشرات', icon: Calculator },
      { tab: 'first-90-days', label: 'تخطيط تنفيذ المشروع', icon: ListChecks },
      { tab: 'startup-financing', label: 'شركات تمويل المشاريع', icon: Building2 },
    ],
  },
  {
    title: 'ملحقات المشروع',
    icon: Palette,
    items: [
      { tab: 'unicorn-benchmark', label: 'رادار اليونيكورن', icon: Globe },
      { tab: 'brand-identity', label: 'الهوية البصرية', icon: Palette },
    ],
  },
  {
    title: 'المركز المعرفي',
    icon: BookOpen,
    items: [{ tab: 'platform-academy', label: 'أكاديمية المنصة', icon: BookOpen }],
  },
];

function getNextStep(
  stage: WorkspaceJourneyStage,
  validationScore: number,
  readinessScore: number,
  pendingTask?: { title: string; description: string },
) {
  if (stage === 'execution' || readinessScore >= 65) {
    return pendingTask
      ? {
          title: pendingTask.title,
          description: pendingTask.description,
          actionLabel: 'فتح تخطيط التنفيذ',
          targetTab: 'first-90-days',
        }
      : {
          title: 'راجع خطة التنفيذ التالية',
          description: 'لا توجد مهمة معلقة واضحة؛ راجع خطة 30-60-90 وحدد أقرب إنجاز قابل للقياس.',
          actionLabel: 'فتح تخطيط التنفيذ',
          targetTab: 'first-90-days',
        };
  }

  if (validationScore < 55) {
    return {
      title: 'ارفع مستوى التحقق السوقي',
      description: 'ثبّت العميل والمشكلة وحجم الفرصة قبل الانتقال إلى قرار استثماري.',
      actionLabel: 'فتح استكشاف السوق',
      targetTab: 'market-discovery',
    };
  }

  return {
    title: 'أغلق الفجوات الأساسية في الدراسة',
    description: 'أكمل الأقسام الناقصة في الوثيقة حتى تصبح الخطة جاهزة للمراجعة والتنفيذ.',
    actionLabel: 'فتح محرر الدراسة',
    targetTab: 'editor',
  };
}

export const UnifiedWorkspace: React.FC<{
  setActiveTab: (tab: string, options?: { replace?: boolean; path?: string }) => void;
}> = ({ setActiveTab }) => {
  const { workspace, updateProfile, activeProjectId } = useProjectWorkspace();
  const [isEditingName, setIsEditingName] = useState(false);
  const [projectNameInput, setProjectNameInput] = useState(workspace.profile.name || '');

  const projectName = workspace.profile.name || 'المشروع النشط الحالي';
  const stage = workspace.currentStage || 'discovery';
  const stageDetails = STAGE_DETAILS[stage];
  const currentStageIndex = STAGES.findIndex((item) => item.id === stage);
  const sections = workspace.planSections || [];
  const completedSections = sections.filter((item) => item.content && item.content.trim().length > 30).length;
  const totalSections = sections.length || 10;
  const executionTasks = [
    ...(workspace.execution.autoTasks || []),
    ...(workspace.execution.firstCustomerSprint || []),
  ];
  const completedTasks = executionTasks.filter((task) => task.status === 'completed').length;
  const pendingTask = executionTasks.find((task) => task.status !== 'completed');
  const nextStep = useMemo(
    () => getNextStep(stage, workspace.metrics.validationScore, workspace.metrics.readinessScore, pendingTask),
    [pendingTask, stage, workspace.metrics.readinessScore, workspace.metrics.validationScore],
  );

  const navigateToProjectTool = (tab: string) => {
    if (!activeProjectId) {
      setActiveTab(tab);
      return;
    }

    const path = tab === 'financial-calculator'
      ? getFinancialCalculatorProjectPath(activeProjectId)
      : tab === 'first-90-days'
        ? getFirst90DaysProjectPath(activeProjectId)
        : undefined;
    setActiveTab(tab, path ? { path } : undefined);
  };

  const handleSaveProjectName = () => {
    if (projectNameInput.trim()) updateProfile({ name: projectNameInput.trim() });
    setIsEditingName(false);
  };

  return (
    <main dir="rtl" className="mx-auto w-full max-w-6xl space-y-4 px-3 py-4 text-right sm:px-5 sm:py-6">
      <header className="flex flex-col gap-3 rounded-2xl bg-card p-4 shadow-2xs sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div className="min-w-0">
          <div className="mb-1 flex flex-wrap items-center gap-2">
            <Badge variant="secondary" className="border-0 bg-primary/10 text-primary">مساحة التنفيذ</Badge>
            <span className="text-xs font-medium text-muted-foreground">هنا تعرف موقع مشروعك وما يجب فعله الآن</span>
          </div>
          {isEditingName ? (
            <div className="flex max-w-xl items-center gap-2">
              <input
                type="text"
                value={projectNameInput}
                onChange={(event) => setProjectNameInput(event.target.value)}
                onKeyDown={(event) => event.key === 'Enter' && handleSaveProjectName()}
                className="h-9 min-w-0 flex-1 rounded-lg border-0 bg-muted/40 px-3 text-lg font-black text-foreground outline-none focus:bg-background focus:ring-2 focus:ring-primary/20"
                autoFocus
              />
              <Button size="sm" onClick={handleSaveProjectName} className="gap-1 font-bold text-xs">
                <Check className="size-4" /> حفظ
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <h1 className="truncate text-xl font-black tracking-tight text-foreground sm:text-2xl">{projectName}</h1>
              <button
                type="button"
                onClick={() => setIsEditingName(true)}
                className="flex shrink-0 items-center gap-1 rounded-md bg-muted/60 px-2 py-1 text-[11px] font-bold text-muted-foreground transition-colors hover:text-primary"
              >
                <Edit3 className="size-3.5" /> تعديل
              </button>
            </div>
          )}
        </div>
        <Button onClick={() => setActiveTab('my-plans')} variant="outline" size="sm" className="w-full shrink-0 gap-2 border-0 bg-muted/40 font-bold text-xs sm:w-auto">
          <FolderKanban className="size-4 text-primary" /> تغيير المشروع
        </Button>
      </header>

      <section className="grid gap-4 lg:grid-cols-[1.35fr_0.65fr]">
        <Card className="border-0 bg-primary/[0.04] shadow-2xs">
          <CardContent className="space-y-4 p-4 sm:p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <Badge variant="outline" className="border-0 bg-background text-primary">المرحلة الحالية</Badge>
                <h2 className="text-xl font-black text-foreground sm:text-2xl">{stageDetails.title}</h2>
                <p className="max-w-2xl text-xs leading-6 text-muted-foreground">{stageDetails.description}</p>
              </div>
              <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <Target className="size-6" />
              </div>
            </div>

            <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
              {STAGES.map((item, index) => {
                const isCurrent = item.id === stage;
                const isCompleted = index < currentStageIndex;
                return (
                  <div key={item.id} className="space-y-1 text-center">
                    <div className={cn(
                      'mx-auto flex size-6 items-center justify-center rounded-full text-[10px] font-black',
                      isCurrent ? 'bg-primary text-primary-foreground' : isCompleted ? 'bg-emerald-500/15 text-emerald-700' : 'bg-muted text-muted-foreground',
                    )}>
                      {isCompleted ? <CheckCircle2 className="size-3.5" /> : index + 1}
                    </div>
                    <span className={cn('text-[10px] font-bold', isCurrent ? 'text-primary' : 'text-muted-foreground')}>{item.label}</span>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-col gap-3 rounded-xl bg-background p-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p className="text-[11px] font-bold text-primary">الخطوة التالية</p>
                <p className="truncate text-sm font-black text-foreground">{nextStep.title}</p>
                <p className="mt-0.5 text-xs leading-5 text-muted-foreground">{nextStep.description}</p>
              </div>
              <Button onClick={() => navigateToProjectTool(nextStep.targetTab)} size="sm" className="shrink-0 gap-2 font-bold text-xs">
                {nextStep.actionLabel} <ArrowLeft className="size-4" />
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 bg-card shadow-2xs">
          <CardHeader className="p-4 pb-2 sm:p-5 sm:pb-2">
            <CardTitle className="flex items-center gap-2 text-base font-black">
              <ListChecks className="size-5 text-primary" /> لقطة سريعة
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-3 gap-2 p-4 pt-2 sm:p-5 sm:pt-2">
            <div className="rounded-xl bg-muted/40 p-2.5">
              <p className="text-[10px] font-bold text-muted-foreground">جاهزية</p>
              <p className="mt-1 text-lg font-black text-foreground">{workspace.metrics.readinessScore}%</p>
            </div>
            <div className="rounded-xl bg-muted/40 p-2.5">
              <p className="text-[10px] font-bold text-muted-foreground">الدراسة</p>
              <p className="mt-1 text-lg font-black text-foreground">{completedSections}/{totalSections}</p>
            </div>
            <div className="rounded-xl bg-muted/40 p-2.5">
              <p className="text-[10px] font-bold text-muted-foreground">التنفيذ</p>
              <p className="mt-1 text-lg font-black text-foreground">{completedTasks}/{Math.max(executionTasks.length, 1)}</p>
            </div>
            <div className="col-span-3 space-y-2 pt-2">
              <div className="flex items-center justify-between text-[11px] font-bold text-muted-foreground">
                <span>التقدم في رحلة المشروع</span>
                <span className="text-foreground">{workspace.metrics.journeyProgress}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-muted">
                <div className="h-full rounded-full bg-primary" style={{ width: `${workspace.metrics.journeyProgress}%` }} />
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {NAV_GROUPS.map((group) => {
          const GroupIcon = group.icon;
          return (
            <Card key={group.title} className="border-0 bg-card shadow-2xs">
              <CardHeader className="flex flex-row items-center justify-between p-3.5 pb-2">
                <CardTitle className="flex items-center gap-2 text-sm font-black">
                  <GroupIcon className="size-4 text-primary" /> {group.title}
                </CardTitle>
                <span className="text-[10px] font-bold text-muted-foreground">{group.items.length} روابط</span>
              </CardHeader>
              <CardContent className="grid gap-1 p-3.5 pt-1">
                {group.items.map((item) => {
                  const ItemIcon = item.icon;
                  return (
                    <button
                      key={item.tab}
                      type="button"
                      onClick={() => navigateToProjectTool(item.tab)}
                      className="flex min-h-9 items-center gap-2 rounded-lg bg-muted/30 px-2.5 text-right text-xs font-bold text-foreground transition-colors hover:bg-primary/10 hover:text-primary"
                    >
                      <ItemIcon className="size-3.5 shrink-0 text-muted-foreground" />
                      <span className="min-w-0 flex-1 truncate">{item.label}</span>
                      <ArrowLeft className="size-3.5 shrink-0 text-muted-foreground" />
                    </button>
                  );
                })}
              </CardContent>
            </Card>
          );
        })}
      </section>

      <Card className="border-0 bg-card shadow-2xs">
        <CardHeader className="flex flex-row items-center justify-between gap-3 p-4 pb-2 sm:p-5 sm:pb-2">
          <div>
            <CardTitle className="flex items-center gap-2 text-base font-black">
              <Rocket className="size-5 text-primary" /> أولويات التنفيذ
            </CardTitle>
            <p className="mt-1 text-xs text-muted-foreground">أقرب المهام التي تحوّل الدراسة إلى حركة فعلية.</p>
          </div>
          <Button variant="ghost" size="sm" onClick={() => navigateToProjectTool('first-90-days')} className="gap-1 text-xs font-bold text-primary">
            عرض الخطة <ArrowLeft className="size-4" />
          </Button>
        </CardHeader>
        <CardContent className="grid gap-2 p-4 pt-2 sm:grid-cols-3 sm:p-5 sm:pt-2">
          {executionTasks.filter((task) => task.status !== 'completed').slice(0, 3).map((task) => (
            <button
              key={task.id}
              type="button"
              onClick={() => navigateToProjectTool('first-90-days')}
              className="flex items-start gap-2 rounded-xl bg-muted/30 p-3 text-right transition-colors hover:bg-primary/10"
            >
              <span className={cn('mt-0.5 size-2 shrink-0 rounded-full', task.priority === 'high' ? 'bg-amber-500' : 'bg-primary/50')} />
              <span className="min-w-0">
                <span className="block truncate text-xs font-black text-foreground">{task.title}</span>
                <span className="mt-1 block line-clamp-2 text-[11px] leading-5 text-muted-foreground">{task.description}</span>
              </span>
            </button>
          ))}
          {executionTasks.every((task) => task.status === 'completed') ? (
            <div className="col-span-full flex items-center gap-2 rounded-xl bg-emerald-500/10 p-3 text-xs font-bold text-emerald-700">
              <CheckCircle2 className="size-4" /> تم إغلاق المهام الحالية. أضف هدف التنفيذ التالي من خطة المشروع.
            </div>
          ) : null}
        </CardContent>
      </Card>
    </main>
  );
};
