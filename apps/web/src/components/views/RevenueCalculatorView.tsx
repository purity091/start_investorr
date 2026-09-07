"use client";

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { cn } from '@/lib/utils';
import { Calculator, TrendingUp, DollarSign, ArrowLeft, Save, Sparkles, CheckCircle2, PieChart, RefreshCw, Target, FileSpreadsheet, ShieldCheck, Info, BriefcaseBusiness, Loader2, Plus } from 'lucide-react';

import { useOptionalProjectWorkspace } from '@/features/workspace/ProjectWorkspaceContext';
import { useAuth } from '@/features/auth/AuthContext';
import { supabase } from '@/lib/supabase';
import { WorkspaceFinancialEstimate } from '@/types';
import { getFinancialCalculatorProjectId, getFinancialCalculatorProjectPath } from '@/utils/routes';

interface RevenueCalculatorViewProps {
  setActiveTab?: (tab: string, options?: { replace?: boolean; path?: string }) => void;
}

interface CalculatorProject {
  id: string;
  project_title: string | null;
  sector_label: string | null;
  current_stage: string | null;
  readiness_score: number | null;
  updated_at: string;
}

const PROJECT_STAGE_LABELS: Record<string, string> = {
  discovery: 'اكتشاف',
  analysis: 'تحليل',
  decision: 'قرار',
  planning: 'تخطيط',
  execution: 'تنفيذ',
};

const ProjectSelection: React.FC<{
  projects: CalculatorProject[];
  isLoading: boolean;
  error: string | null;
  onSelect: (project: CalculatorProject) => void;
  onRetry: () => void;
  onCreateProject: () => void;
}> = ({ projects, isLoading, error, onSelect, onRetry, onCreateProject }) => (
  <main dir="rtl" className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-3 py-6 text-right sm:px-6 sm:py-10 lg:px-8">
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2 text-xs font-bold text-primary">
        <Calculator className="size-4" />
        <span>تنفيذ دراسة الجدوى</span>
      </div>
      <h1 className="text-3xl font-black tracking-tight text-foreground sm:text-4xl">اختر مشروعاً للحساب المالي</h1>
      <p className="max-w-2xl text-sm font-medium leading-7 text-muted-foreground sm:text-base">
        احفظ الأرباح والمؤشرات داخل المشروع الصحيح، وارجع إلى نفس التقديرات عند متابعة التنفيذ أو تحديث دراسة الجدوى.
      </p>
    </div>

    {isLoading ? (
      <Card className="border-0 shadow-2xs">
        <CardContent className="flex min-h-44 items-center justify-center gap-2 text-sm font-semibold text-muted-foreground">
          <Loader2 className="size-5 animate-spin text-primary" /> جاري تحميل مشاريعك...
        </CardContent>
      </Card>
    ) : error ? (
      <Card className="border-0 shadow-2xs">
        <CardContent className="flex flex-col items-center gap-3 py-12 text-center">
          <Info className="size-8 text-destructive" />
          <p className="text-sm font-bold text-foreground">تعذر تحميل المشاريع</p>
          <p className="text-xs text-muted-foreground">{error}</p>
          <Button type="button" size="sm" onClick={onRetry}>إعادة المحاولة</Button>
        </CardContent>
      </Card>
    ) : projects.length === 0 ? (
      <Card className="border-0 shadow-2xs">
        <CardContent className="flex flex-col items-center gap-3 py-12 text-center">
          <BriefcaseBusiness className="size-9 text-muted-foreground" />
          <p className="text-sm font-bold text-foreground">لا توجد مشاريع محفوظة بعد</p>
          <p className="max-w-md text-xs leading-6 text-muted-foreground">أنشئ دراسة جدوى أولاً، ثم عد إلى الحاسبة لتوثيق توقعاتها المالية داخل المشروع.</p>
          <Button type="button" size="sm" onClick={onCreateProject} className="gap-1.5"><Plus className="size-4" /> إنشاء مشروع</Button>
        </CardContent>
      </Card>
    ) : (
      <Table containerClassName="border-0 bg-card shadow-2xs" className="min-w-[760px]" dir="rtl">
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className="min-w-[230px]">المشروع</TableHead>
            <TableHead>القطاع</TableHead>
            <TableHead>المرحلة</TableHead>
            <TableHead className="text-center">الجاهزية</TableHead>
            <TableHead>آخر تحديث</TableHead>
            <TableHead className="text-left">الإجراء</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {projects.map((project) => (
            <TableRow key={project.id} className="group">
              <TableCell>
                <div className="flex items-center gap-3">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <BriefcaseBusiness className="size-4" />
                  </div>
                  <span className="max-w-[260px] truncate font-bold text-foreground">{project.project_title || 'مشروع بدون اسم'}</span>
                </div>
              </TableCell>
              <TableCell className="text-xs font-medium text-muted-foreground">{project.sector_label || 'قطاع غير محدد'}</TableCell>
              <TableCell>
                <Badge variant="secondary" className="rounded-md border-0 bg-muted/60 text-[10px]">
                  {PROJECT_STAGE_LABELS[project.current_stage || ''] || 'غير محددة'}
                </Badge>
              </TableCell>
              <TableCell className="text-center">
                <span className="font-bold tabular-nums text-foreground">{project.readiness_score ?? 0}%</span>
              </TableCell>
              <TableCell className="text-xs font-medium tabular-nums text-muted-foreground">
                {project.updated_at ? new Date(project.updated_at).toLocaleDateString('ar-SA-u-nu-latn') : '—'}
              </TableCell>
              <TableCell className="text-left">
                <Button type="button" size="sm" onClick={() => onSelect(project)} className="gap-1.5 whitespace-nowrap font-bold">
                  <Calculator className="size-3.5" /> فتح الحاسبة
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    )}
  </main>
);

export const RevenueCalculatorView: React.FC<RevenueCalculatorViewProps> = ({ setActiveTab }) => {
  const projectWorkspaceContext = useOptionalProjectWorkspace();
  const loadProject = projectWorkspaceContext?.loadProject;
  const { user, loading: authLoading } = useAuth();
  const routeProjectId = getFinancialCalculatorProjectId(window.location.pathname);
  const [projects, setProjects] = useState<CalculatorProject[]>([]);
  const [isProjectsLoading, setIsProjectsLoading] = useState(true);
  const [projectsError, setProjectsError] = useState<string | null>(null);
  const [projectsReloadToken, setProjectsReloadToken] = useState(0);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(routeProjectId);
  const [isProjectLoading, setIsProjectLoading] = useState(Boolean(routeProjectId));
  const hydratedEstimateRef = useRef<string | null>(null);

  useEffect(() => {
    if (authLoading) return;
    if (!user?.id) {
      return;
    }

    let cancelled = false;
    const loadProjects = async () => {
      setIsProjectsLoading(true);
      setProjectsError(null);
      const { data, error } = await supabase
        .from('business_canvas')
        .select('id, project_title, sector_label, current_stage, readiness_score, updated_at')
        .eq('user_id', user.id)
        .is('deleted_at', null)
        .order('updated_at', { ascending: false })
        .limit(50);

      if (cancelled) return;
      if (error) {
        setProjectsError('تحقق من الاتصال ثم حاول مرة أخرى.');
      } else {
        setProjects((data || []) as CalculatorProject[]);
      }
      setIsProjectsLoading(false);
    };

    void loadProjects();
    return () => {
      cancelled = true;
    };
  }, [authLoading, projectsReloadToken, user?.id]);

  useEffect(() => {
    if (!routeProjectId || !loadProject || !user) return;

    let cancelled = false;
    void loadProject(routeProjectId).finally(() => {
      if (!cancelled) setIsProjectLoading(false);
    });

    return () => {
      cancelled = true;
    };
  }, [loadProject, routeProjectId, user]);

  // Calculator Model Type
  const [modelType, setModelType] = useState<'saas' | 'sales'>('saas');

  // SaaS Calculator Inputs
  const [subscribers, setSubscribers] = useState<number>(250);
  const [pricePerMonth, setPricePerMonth] = useState<number>(49);
  const [churnRate, setChurnRate] = useState<number>(3.0);
  const [cac, setCac] = useState<number>(120); // Customer Acquisition Cost
  const [monthlyExpense, setMonthlyExpense] = useState<number>(3500); // Fixed Monthly OpEx

  // One-time Sales Inputs
  const [monthlyOrders, setMonthlyOrders] = useState<number>(400);
  const [avgOrderValue, setAvgOrderValue] = useState<number>(85);
  const [cogsPercentage, setCogsPercentage] = useState<number>(40); // Cost of Goods Sold %

  const [isSaved, setIsSaved] = useState(false);

  // Calculations stay above the conditional project screens so the hook order remains stable.
  const metrics = useMemo(() => {
    if (modelType === 'saas') {
      const mrr = subscribers * pricePerMonth;
      const arr = mrr * 12;
      const ltv = churnRate > 0 ? (pricePerMonth / (churnRate / 100)) : 0;
      const ltvCacRatio = cac > 0 ? (ltv / cac) : 0;
      const paybackMonths = pricePerMonth > 0 ? Math.ceil(cac / pricePerMonth) : 0;
      const annualOpEx = monthlyExpense * 12;
      const netProfitAnnual = Math.max(0, arr - annualOpEx);
      const netMargin = arr > 0 ? ((netProfitAnnual / arr) * 100) : 0;

      return {
        mrr: Math.round(mrr),
        arr: Math.round(arr),
        ltv: Math.round(ltv),
        ltvCacRatio: parseFloat(ltvCacRatio.toFixed(1)),
        paybackMonths,
        annualOpEx: Math.round(annualOpEx),
        netProfitAnnual: Math.round(netProfitAnnual),
        netMargin: Math.round(netMargin)
      };
    }

    const grossMonthlyRevenue = monthlyOrders * avgOrderValue;
    const grossAnnualRevenue = grossMonthlyRevenue * 12;
    const cogsMonthly = grossMonthlyRevenue * (cogsPercentage / 100);
    const grossProfitMonthly = grossMonthlyRevenue - cogsMonthly;
    const annualOpEx = monthlyExpense * 12;
    const netProfitAnnual = Math.max(0, (grossProfitMonthly * 12) - annualOpEx);
    const netMargin = grossAnnualRevenue > 0 ? ((netProfitAnnual / grossAnnualRevenue) * 100) : 0;

    return {
      mrr: Math.round(grossMonthlyRevenue),
      arr: Math.round(grossAnnualRevenue),
      ltv: Math.round(avgOrderValue * 2.5),
      ltvCacRatio: 3.2,
      paybackMonths: 1,
      annualOpEx: Math.round(annualOpEx),
      netProfitAnnual: Math.round(netProfitAnnual),
      netMargin: Math.round(netMargin)
    };
  }, [modelType, subscribers, pricePerMonth, churnRate, cac, monthlyExpense, monthlyOrders, avgOrderValue, cogsPercentage]);

  const selectedProject = projects.find((project) => project.id === selectedProjectId) || null;
  const activeProjectId = projectWorkspaceContext?.activeProjectId || null;
  const isProjectReady = Boolean(selectedProjectId && activeProjectId === selectedProjectId && !isProjectLoading);

  useEffect(() => {
    if (!isProjectReady || !selectedProjectId || !projectWorkspaceContext || hydratedEstimateRef.current === selectedProjectId) return;

    const savedEstimate = projectWorkspaceContext.workspace.financialEstimates?.[0];
    hydratedEstimateRef.current = selectedProjectId;

    queueMicrotask(() => {
      if (!savedEstimate || hydratedEstimateRef.current !== selectedProjectId) return;
      setModelType(savedEstimate.modelType);
      if (typeof savedEstimate.subscribers === 'number') setSubscribers(savedEstimate.subscribers);
      if (typeof savedEstimate.pricePerMonth === 'number') setPricePerMonth(savedEstimate.pricePerMonth);
      if (typeof savedEstimate.churnRate === 'number') setChurnRate(savedEstimate.churnRate);
      if (typeof savedEstimate.cac === 'number') setCac(savedEstimate.cac);
      if (typeof savedEstimate.monthlyExpense === 'number') setMonthlyExpense(savedEstimate.monthlyExpense);
      if (typeof savedEstimate.monthlyOrders === 'number') setMonthlyOrders(savedEstimate.monthlyOrders);
      if (typeof savedEstimate.avgOrderValue === 'number') setAvgOrderValue(savedEstimate.avgOrderValue);
      if (typeof savedEstimate.cogsPercentage === 'number') setCogsPercentage(savedEstimate.cogsPercentage);
    });
  }, [isProjectReady, projectWorkspaceContext, selectedProjectId]);

  const handleSelectProject = (project: CalculatorProject) => {
    setSelectedProjectId(project.id);
    setIsProjectLoading(true);
    hydratedEstimateRef.current = null;
    setActiveTab?.('financial-calculator', { path: getFinancialCalculatorProjectPath(project.id) });
  };

  const handleChangeProject = () => {
    setSelectedProjectId(null);
    setIsProjectLoading(false);
    hydratedEstimateRef.current = null;
    setActiveTab?.('financial-calculator', { path: '/financial-calculator', replace: true });
  };

  if (authLoading) {
    return <ProjectSelection projects={[]} isLoading error={null} onSelect={() => undefined} onRetry={() => undefined} onCreateProject={() => undefined} />;
  }

  if (!user) {
    return <ProjectSelection projects={[]} isLoading={false} error="يجب تسجيل الدخول للوصول إلى مشاريعك وتقديراتها المالية." onSelect={() => undefined} onRetry={() => undefined} onCreateProject={() => setActiveTab?.('login')} />;
  }

  if (!selectedProjectId || !selectedProject) {
    return (
      <ProjectSelection
        projects={projects}
        isLoading={isProjectsLoading}
        error={projectsError}
        onSelect={handleSelectProject}
        onRetry={() => setProjectsReloadToken((current) => current + 1)}
        onCreateProject={() => setActiveTab?.('new-plan')}
      />
    );
  }

  if (isProjectLoading || !isProjectReady) {
    return (
      <div dir="rtl" className="flex min-h-[420px] items-center justify-center gap-2 text-sm font-bold text-muted-foreground">
        <Loader2 className="size-5 animate-spin text-primary" /> جاري تحميل مساحة المشروع المالية...
      </div>
    );
  }

  const handleSaveToWorkspace = () => {
    if (!projectWorkspaceContext || !selectedProjectId || !isProjectReady || activeProjectId !== selectedProjectId) return;
    setIsSaved(true);

    {
      const { workspace, updateWorkspace } = projectWorkspaceContext;
      const existingEstimates = workspace.financialEstimates || [];

      const newEstimate: WorkspaceFinancialEstimate = {
        id: `est-${Date.now()}`,
        modelType,
        modelTitle: modelType === 'saas' ? 'نموذج اشتراكات SaaS المتكررة' : 'نموذج المبيعات والخدمات المباشرة',
        mrr: metrics.mrr,
        arr: metrics.arr,
        ltv: metrics.ltv,
        cac: modelType === 'saas' ? cac : 0,
        ltvCacRatio: metrics.ltvCacRatio,
        paybackMonths: metrics.paybackMonths,
        monthlyExpense,
        annualOpEx: metrics.annualOpEx,
        netProfitAnnual: metrics.netProfitAnnual,
        netMargin: metrics.netMargin,
        feasibilityGrade: metrics.ltvCacRatio >= 3.0 ? 'ممتازة (3x+)' : 'تستدعي التحسين',
        savedAt: new Date().toISOString(),
        subscribers,
        pricePerMonth,
        churnRate,
        monthlyOrders,
        avgOrderValue,
        cogsPercentage,
      };

      const filtered = existingEstimates.filter((est) => est.modelType !== modelType);
      const updatedEstimates = [newEstimate, ...filtered];

      const updatedKpis = [...(workspace.execution.kpis || [])];
      const mrrKpiIndex = updatedKpis.findIndex((k) => k.id === 'fin-kpi-mrr' || k.label.includes('الإيراد الشهري'));
      if (mrrKpiIndex >= 0) {
        updatedKpis[mrrKpiIndex] = {
          ...updatedKpis[mrrKpiIndex],
          value: `$${metrics.mrr.toLocaleString('en-US')}`,
          insight: `محدث بحسب تقديرات ${newEstimate.modelTitle}`,
        };
      } else {
        updatedKpis.push({
          id: 'fin-kpi-mrr',
          label: 'الإيراد الشهري (MRR)',
          value: `$${metrics.mrr.toLocaleString('en-US')}`,
          target: `$${(metrics.mrr * 1.5).toLocaleString('en-US')}`,
          insight: `تقدير حي مأخوذ من حاسبة الأرباح والمؤشرات.`,
        });
      }

      updateWorkspace({
        financialEstimates: updatedEstimates,
        execution: {
          ...workspace.execution,
          kpis: updatedKpis,
        },
      });
    }

    setTimeout(() => setIsSaved(false), 4000);
  };

  return (
    <div dir="rtl" className="mx-auto flex w-full max-w-7xl flex-col gap-4 sm:gap-8 px-3 py-3 sm:px-6 sm:py-8 lg:px-8 font-sans pb-12 animate-in fade-in slide-in-from-bottom-4 duration-500">

      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-2">
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-muted-foreground">
            <BriefcaseBusiness className="size-3.5 text-primary" />
            <span>المشروع الحالي: <strong className="text-foreground">{selectedProject.project_title || 'مشروع بدون اسم'}</strong></span>
            <Button type="button" variant="ghost" size="xs" onClick={handleChangeProject} className="h-7 rounded-md px-2 text-[11px] text-primary">
              تغيير المشروع
            </Button>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            حاسبة الأرباح والمؤشرات المالية
          </h1>
          <p className="max-w-3xl text-sm sm:text-base leading-relaxed text-slate-600 font-medium">
            نموذج تحليلي تفاعلي مخصص لتقدير الإيرادات المتكررة، التكاليف التشغيلية، القيمة الممتدة للعميل (LTV)، وهامش الربح السنوي للمشروع.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <div className="inline-flex p-1 rounded-lg bg-muted border border-border text-xs font-semibold gap-1">
            <button
              onClick={() => setModelType('saas')}
              className={cn(
                "px-3 py-1.5 rounded-md transition-all flex items-center justify-center gap-1.5 cursor-pointer",
                modelType === 'saas'
                  ? "bg-background text-foreground font-bold shadow-2xs border border-border"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <RefreshCw className="size-3.5" />
              اشتراكات متكررة (SaaS)
            </button>
            <button
              onClick={() => setModelType('sales')}
              className={cn(
                "px-3 py-1.5 rounded-md transition-all flex items-center justify-center gap-1.5 cursor-pointer",
                modelType === 'sales'
                  ? "bg-background text-foreground font-bold shadow-2xs border border-border"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <PieChart className="size-3.5" />
              مبيعات / خدمات مباشرة
            </button>
          </div>

          <Button
            onClick={handleSaveToWorkspace}
            variant={isSaved ? "secondary" : "default"}
            size="sm"
            disabled={!isProjectReady || isSaved}
            className="font-bold text-xs h-9 gap-1.5 shadow-2xs cursor-pointer"
          >
            {isSaved ? <CheckCircle2 className="size-4 text-emerald-600" /> : <Save className="size-4" />}
            {isSaved ? "تم الحفظ" : "حفظ التقديرات"}
          </Button>
        </div>
      </div>

      {/* Key Financial Cards Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

        {/* MRR Card */}
        <Card className="border-border shadow-xs">
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-muted-foreground">الإيراد الشهري (MRR)</span>
              <div className="size-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                <DollarSign className="size-4" />
              </div>
            </div>
            <div className="text-2xl font-extrabold text-foreground">${metrics.mrr.toLocaleString('en-US')}</div>
            <p className="text-[11px] text-muted-foreground mt-1">الدخل المتوقع شهرياً من العمليات</p>
          </CardContent>
        </Card>

        {/* ARR Card */}
        <Card className="border-border shadow-xs">
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-muted-foreground">الإيراد السنوي (ARR)</span>
              <div className="size-8 rounded-lg bg-emerald-500/10 text-emerald-600 flex items-center justify-center">
                <TrendingUp className="size-4" />
              </div>
            </div>
            <div className="text-2xl font-extrabold text-emerald-600">${metrics.arr.toLocaleString('en-US')}</div>
            <p className="text-[11px] text-muted-foreground mt-1">معدل الإيراد المتكرر سنوياً</p>
          </CardContent>
        </Card>

        {/* Annual Net Profit */}
        <Card className="border-border shadow-xs">
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-muted-foreground">صافي الربح السنوي المتوقع</span>
              <div className="size-8 rounded-lg bg-purple-500/10 text-purple-600 flex items-center justify-center">
                <Sparkles className="size-4" />
              </div>
            </div>
            <div className="text-2xl font-extrabold text-purple-600">${metrics.netProfitAnnual.toLocaleString('en-US')}</div>
            <div className="flex items-center justify-between text-[11px] text-muted-foreground mt-1">
              <span>هامش الربح الصافي:</span>
              <span className="font-bold text-foreground">{metrics.netMargin}%</span>
            </div>
          </CardContent>
        </Card>

        {/* LTV & Health Indicator */}
        <Card className="border-border shadow-xs">
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-muted-foreground">قيمة العميل (LTV)</span>
              <div className="size-8 rounded-lg bg-amber-500/10 text-amber-600 flex items-center justify-center">
                <Target className="size-4" />
              </div>
            </div>
            <div className="text-2xl font-extrabold text-foreground">${metrics.ltv.toLocaleString('en-US')}</div>
            <div className="flex items-center gap-1.5 mt-1">
              <Badge variant="outline" className="text-[10px] font-semibold">
                نسبة LTV/CAC: {metrics.ltvCacRatio}x
              </Badge>
            </div>
          </CardContent>
        </Card>

      </div>

      {/* Main Interactive Grid */}
      <div className="grid lg:grid-cols-12 gap-6">

        {/* Left Inputs Column */}
        <div className="lg:col-span-6 space-y-6">
          <Card className="border-border shadow-xs">
            <CardHeader className="p-5 border-b border-border">
              <CardTitle className="text-base font-bold flex items-center gap-2">
                <Calculator className="size-4 text-primary" />
                مدخلات التقدير المالي
              </CardTitle>
              <CardDescription className="text-xs">عدّل الأرقام أدناه لمشاهدة تأثيرها المباشر على المؤشرات المالية</CardDescription>
            </CardHeader>

            <CardContent className="p-5 space-y-5">

              {modelType === 'saas' ? (
                <>
                  {/* Subscriber Count Input */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-xs font-semibold">
                      <label className="text-foreground">عدد المشتركين الفاعلين</label>
                      <span className="text-xs text-muted-foreground">مشترك</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Input
                        type="number"
                        min={1}
                        max={50000}
                        value={subscribers}
                        onChange={(e) => setSubscribers(Math.max(1, Number(e.target.value)))}
                        className="w-28 text-left text-xs font-bold"
                      />
                      <input
                        type="range"
                        min="10"
                        max="5000"
                        step="10"
                        value={subscribers}
                        onChange={(e) => setSubscribers(Number(e.target.value))}
                        className="flex-1 accent-primary h-2 bg-muted rounded-lg cursor-pointer"
                      />
                    </div>
                  </div>

                  {/* Monthly Subscription Price */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-xs font-semibold">
                      <label className="text-foreground">سعر الاشتراك الشهري ($)</label>
                      <span className="text-xs text-muted-foreground">دولار / شهر</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Input
                        type="number"
                        min={1}
                        max={5000}
                        value={pricePerMonth}
                        onChange={(e) => setPricePerMonth(Math.max(1, Number(e.target.value)))}
                        className="w-28 text-left text-xs font-bold"
                      />
                      <input
                        type="range"
                        min="5"
                        max="1000"
                        step="5"
                        value={pricePerMonth}
                        onChange={(e) => setPricePerMonth(Number(e.target.value))}
                        className="flex-1 accent-primary h-2 bg-muted rounded-lg cursor-pointer"
                      />
                    </div>
                  </div>

                  {/* Churn Rate Input */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-xs font-semibold">
                      <label className="text-foreground">معدل التخلي الشهري (Churn Rate %)</label>
                      <span className="text-xs text-muted-foreground">% شهرياً</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Input
                        type="number"
                        step="0.1"
                        min={0}
                        max={50}
                        value={churnRate}
                        onChange={(e) => setChurnRate(Math.max(0, Number(e.target.value)))}
                        className="w-28 text-left text-xs font-bold"
                      />
                      <input
                        type="range"
                        min="0.5"
                        max="15"
                        step="0.5"
                        value={churnRate}
                        onChange={(e) => setChurnRate(Number(e.target.value))}
                        className="flex-1 accent-primary h-2 bg-muted rounded-lg cursor-pointer"
                      />
                    </div>
                  </div>

                  {/* CAC Input */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-xs font-semibold">
                      <label className="text-foreground">تكلفة الاستحواذ على العميل (CAC $)</label>
                      <span className="text-xs text-muted-foreground">دولار / عميل</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Input
                        type="number"
                        min={0}
                        max={5000}
                        value={cac}
                        onChange={(e) => setCac(Math.max(0, Number(e.target.value)))}
                        className="w-28 text-left text-xs font-bold"
                      />
                      <input
                        type="range"
                        min="10"
                        max="1000"
                        step="10"
                        value={cac}
                        onChange={(e) => setCac(Number(e.target.value))}
                        className="flex-1 accent-primary h-2 bg-muted rounded-lg cursor-pointer"
                      />
                    </div>
                  </div>
                </>
              ) : (
                <>
                  {/* Monthly Orders Input */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-xs font-semibold">
                      <label className="text-foreground">المبيعات / الطلبات الشهرية</label>
                      <span className="text-xs text-muted-foreground">طلب / شهرياً</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Input
                        type="number"
                        min={1}
                        max={100000}
                        value={monthlyOrders}
                        onChange={(e) => setMonthlyOrders(Math.max(1, Number(e.target.value)))}
                        className="w-28 text-left text-xs font-bold"
                      />
                      <input
                        type="range"
                        min="20"
                        max="10000"
                        step="50"
                        value={monthlyOrders}
                        onChange={(e) => setMonthlyOrders(Number(e.target.value))}
                        className="flex-1 accent-primary h-2 bg-muted rounded-lg cursor-pointer"
                      />
                    </div>
                  </div>

                  {/* Average Order Value Input */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-xs font-semibold">
                      <label className="text-foreground">متوسط قيمة الطلب (AOV $)</label>
                      <span className="text-xs text-muted-foreground">دولار / طلب</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Input
                        type="number"
                        min={1}
                        max={10000}
                        value={avgOrderValue}
                        onChange={(e) => setAvgOrderValue(Math.max(1, Number(e.target.value)))}
                        className="w-28 text-left text-xs font-bold"
                      />
                      <input
                        type="range"
                        min="10"
                        max="2000"
                        step="10"
                        value={avgOrderValue}
                        onChange={(e) => setAvgOrderValue(Number(e.target.value))}
                        className="flex-1 accent-primary h-2 bg-muted rounded-lg cursor-pointer"
                      />
                    </div>
                  </div>

                  {/* COGS Input */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-xs font-semibold">
                      <label className="text-foreground">نسبة تكلفة المنتجات (COGS %)</label>
                      <span className="text-xs text-muted-foreground">% من الإيراد</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Input
                        type="number"
                        min={0}
                        max={95}
                        value={cogsPercentage}
                        onChange={(e) => setCogsPercentage(Math.max(0, Number(e.target.value)))}
                        className="w-28 text-left text-xs font-bold"
                      />
                      <input
                        type="range"
                        min="10"
                        max="80"
                        step="5"
                        value={cogsPercentage}
                        onChange={(e) => setCogsPercentage(Number(e.target.value))}
                        className="flex-1 accent-primary h-2 bg-muted rounded-lg cursor-pointer"
                      />
                    </div>
                  </div>
                </>
              )}

              {/* Monthly Fixed OpEx */}
              <div className="space-y-2 pt-3 border-t border-border">
                <div className="flex justify-between items-center text-xs font-semibold">
                  <label className="text-foreground">المصاريف التشغيلية الثابتة شهرياً (OpEx $)</label>
                  <span className="text-xs text-muted-foreground">دولار / شهرياً</span>
                </div>
                <div className="flex items-center gap-3">
                  <Input
                    type="number"
                    min={0}
                    max={100000}
                    value={monthlyExpense}
                    onChange={(e) => setMonthlyExpense(Math.max(0, Number(e.target.value)))}
                    className="w-28 text-left text-xs font-bold"
                  />
                  <input
                    type="range"
                    min="500"
                    max="20000"
                    step="500"
                    value={monthlyExpense}
                    onChange={(e) => setMonthlyExpense(Number(e.target.value))}
                    className="flex-1 accent-primary h-2 bg-muted rounded-lg cursor-pointer"
                  />
                </div>
                <p className="text-[11px] text-muted-foreground">تشمل إيجار الخوادم، رواتب الفريق، والتسويق الثابت.</p>
              </div>

            </CardContent>
          </Card>
        </div>

        {/* Right Analysis & Projections Column */}
        <div className="lg:col-span-6 space-y-6">

          {/* Detailed Financial Breakdown Card */}
          <Card className="border-border shadow-xs">
            <CardHeader className="p-5 border-b border-border">
              <CardTitle className="text-base font-bold flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <FileSpreadsheet className="size-4 text-emerald-600" />
                  جدول التدفق المالي التقديري (12 شهر)
                </span>
                <Badge variant="secondary" className="text-[11px] font-semibold">تقدير سنوي</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-5 space-y-4">

              <div className="space-y-2 text-xs font-medium">
                <div className="flex justify-between p-3 rounded-lg bg-muted/40 border border-border">
                  <span className="text-muted-foreground">إجمالي الإيرادات السنوية (Gross Revenue):</span>
                  <span className="font-extrabold text-foreground">${metrics.arr.toLocaleString('en-US')}</span>
                </div>

                <div className="flex justify-between p-3 rounded-lg bg-muted/40 border border-border">
                  <span className="text-muted-foreground">التكاليف التشغيلية السنوية (Annual OpEx):</span>
                  <span className="font-extrabold text-destructive">-${metrics.annualOpEx.toLocaleString('en-US')}</span>
                </div>

                <div className="flex justify-between p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-foreground font-bold">
                  <span>صافي الربح السنوي النهائي (Net Profit):</span>
                  <span className="text-sm font-black text-emerald-600">${metrics.netProfitAnnual.toLocaleString('en-US')}</span>
                </div>
              </div>

              {/* Feasibility Assessment Alert */}
              <div className="p-4 rounded-xl bg-card border border-border shadow-xs space-y-2">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="size-4 text-primary" />
                  <h4 className="text-xs font-bold text-foreground">تقييم الجاهزية والاستثمارية:</h4>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed font-medium">
                  {metrics.ltvCacRatio >= 3.0 ? (
                    <span className="text-emerald-600 font-semibold">
                      مؤشرات ممتازة جداً! نسبة LTV/CAC تبلغ ({metrics.ltvCacRatio}x) وهو معدل يتجاوز المعيار العالمي المطلوب للمستثمرين (3.0x).
                    </span>
                  ) : (
                    <span className="text-amber-600 font-semibold">
                      يحتاج تحسين: نسبة LTV/CAC تبلغ ({metrics.ltvCacRatio}x). يُفضل زيادة سعر الاشتراك أو خفض تكلفة الاستحواذ لزيادة الهامش.
                    </span>
                  )}
                </p>
              </div>

              {/* Next Steps CTA */}
              <div className="pt-2">
                <Button
                  onClick={() => setActiveTab?.('workspace')}
                  className="w-full font-bold text-xs h-10 gap-2 shadow-xs cursor-pointer"
                >
                  ربط التقديرات بالمساحة التنفيذية للمشروع
                  <ArrowLeft className="size-4" />
                </Button>
              </div>

            </CardContent>
          </Card>

          {/* Quick Guidance Box */}
          <div className="p-5 rounded-xl bg-muted/30 border border-border space-y-3">
            <h4 className="text-xs font-bold text-foreground flex items-center gap-2">
              <Info className="size-4 text-primary" />
              كيف تحسب مؤشرات مشروعك بدقة؟
            </h4>
            <ul className="space-y-2 text-xs text-muted-foreground leading-relaxed">
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">•</span>
                <span><strong>MRR:</strong> يمثل الدخل الذي يمكنك الاعتماد عليه كل بداية شهر من الاشتراكات.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">•</span>
                <span><strong>LTV/CAC Ratio:</strong> المقياس الذهبي للمستثمرين؛ يوضح كم دولاراً يولده العميل مقابل كل دولار تُنفقه للاستحواذ عليه.</span>
              </li>
            </ul>
          </div>

        </div>

      </div>

    </div>
  );
};
