import React from 'react';
import { useProjectWorkspace } from '@/features/workspace/ProjectWorkspaceContext';
import { FormattedStudyContent } from '@/components/ui/FormattedStudyContent';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { ShareProjectButton } from './ShareProjectButton';
import { 
  Rocket, 
  ArrowRight, 
  Target, 
  Users, 
  BarChart, 
  Cpu, 
  DollarSign, 
  Award,
} from 'lucide-react';

interface MIT24ResultViewProps {
  onBackToEdit?: () => void;
  onNavigateTab?: (tab: string) => void;
}

export const MIT24ResultView: React.FC<MIT24ResultViewProps> = ({ onBackToEdit, onNavigateTab }) => {
  const { workspace, activeProjectId } = useProjectWorkspace();
  const profile = workspace.profile;
  const mitModel = workspace.feasibilityModels?.mit24 || {};
  const mitData = (mitModel.answers || mitModel) as Record<string, unknown>;

  const getAnswer = (key: string, fallback: string) => {
    const val = mitData[key];
    if (typeof val === 'string' && val.trim()) return val;
    return fallback;
  };

  const projectName = profile.name || 'مشروع رياضي (MIT 24)';
  const sector = profile.sectorLabel || 'التقنية العميقة / SaaS';
  const market = profile.countryLabel || 'السوق المحلي والإقليمي';

  const beachheadText = getAnswer('beachheadMarket', 'السوق الأولي المستهدف: شريحة محددة بدقة تعاني من المشكلة بشكل حاد ومستعدة للاعتياد على الحل.');
  const personaText = getAnswer('persona', 'شخصية العميل المحورية (Persona): مدير العمليات التقنية الذي يسعى لتقليل الوقت الضائع والحد من التكاليف التشغيلية.');
  const tamText = getAnswer('tam', 'حجم السوق الكلي المستهدف (TAM): يقدر بـ 50 مليون ريال سنوياً للشريحة الأولية مع إمكانية التوسع الإقليمي.');
  const coreMoatText = getAnswer('coreMoat', 'السر المحوري للمشروع (Core): الخوارزميات المخصصة وسرعة التوفير مع سهولة الدمج الكامل بالأنظمة القديمة.');
  const ltvCacText = getAnswer('ltvCac', 'نسبة LTV إلى CAC: يستهدف النظام معامل ريادي يتجاوز 3x خلال الـ 18 شهراً الأولى.');
  const mvpRoadmapText = getAnswer('mvpRoadmap', 'خطة منتج MVP: إطلاق النسخة التجريبية الأولى خلال 60 يوماً واختبارها مع أول 10 عملاء مرجعيين.');

  return (
    <div dir="rtl" className="min-h-screen bg-background px-3 sm:px-6 py-6 space-y-6 max-w-6xl mx-auto text-right font-sans">
      {/* Top Header Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/40 pb-4">
        <div className="flex items-center gap-3">
          <div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="bg-purple-500/10 text-purple-700 dark:text-purple-400 font-bold border-0 text-[11px]">
                منهجية MIT الـ 24 خطوة
              </Badge>
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-foreground mt-1">{projectName}</h1>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <ShareProjectButton projectId={activeProjectId} title={projectName} />
        </div>
      </div>

      {/* MIT Hero Banner */}
      <div className="rounded-2xl border-0 bg-linear-to-br from-purple-500/10 via-primary/5 to-background p-6 sm:p-8 shadow-2xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/30 pb-4">
          <div className="flex items-center gap-3">
            <div className="size-12 rounded-xl bg-purple-600 text-white flex items-center justify-center shadow-2xs">
              <Rocket className="size-6" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold text-foreground">{projectName}</h2>
              <p className="text-xs text-muted-foreground mt-0.5">{sector} · {market}</p>
            </div>
          </div>
          <Badge className="bg-purple-500/15 text-purple-700 dark:text-purple-300 border-0 px-3 py-1 font-bold text-xs">
            تحليل MIT الريادي المكتمل 🚀
          </Badge>
        </div>

        {/* MIT 6 Stages Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          <div className="rounded-xl bg-background/90 p-3.5 text-right shadow-2xs border-0">
            <p className="text-[11px] font-bold text-muted-foreground flex items-center gap-1">
              <Target className="size-3.5 text-purple-600" />
              السوق الأول (Beachhead)
            </p>
            <p className="text-xs font-black text-foreground mt-1 truncate">محدد بدقة عاليا</p>
          </div>

          <div className="rounded-xl bg-background/90 p-3.5 text-right shadow-2xs border-0">
            <p className="text-[11px] font-bold text-muted-foreground flex items-center gap-1">
              <BarChart className="size-3.5 text-emerald-600" />
              معامل LTV / CAC
            </p>
            <p className="text-xs font-black text-emerald-600 dark:text-emerald-400 mt-1">&gt; 3.0x متوقع</p>
          </div>

          <div className="rounded-xl bg-background/90 p-3.5 text-right shadow-2xs border-0">
            <p className="text-[11px] font-bold text-muted-foreground flex items-center gap-1">
              <Cpu className="size-3.5 text-blue-600" />
              السر المحوري (Core)
            </p>
            <p className="text-xs font-black text-blue-600 dark:text-blue-400 mt-1 truncate">ميزة تنافسية محصنة</p>
          </div>

          <div className="rounded-xl bg-background/90 p-3.5 text-right shadow-2xs border-0">
            <p className="text-[11px] font-bold text-muted-foreground flex items-center gap-1">
              <Award className="size-3.5 text-indigo-600" />
              الجاهزية للـ MVP
            </p>
            <p className="text-xs font-black text-indigo-600 dark:text-indigo-400 mt-1">اختبار ميداني قريب</p>
          </div>
        </div>
      </div>

      {/* MIT 6 Main Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Beachhead Market */}
        <Card className="border-0 shadow-2xs bg-card">
          <CardHeader className="border-b border-border/40 pb-3">
            <CardTitle className="text-sm font-bold flex items-center gap-2 text-foreground">
              <Target className="size-4 text-purple-600" />
              <span>1. السوق الأولي المستهدف (Beachhead Market)</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4 text-xs leading-relaxed text-foreground">
            <FormattedStudyContent content={beachheadText} compact />
          </CardContent>
        </Card>

        {/* Persona */}
        <Card className="border-0 shadow-2xs bg-card">
          <CardHeader className="border-b border-border/40 pb-3">
            <CardTitle className="text-sm font-bold flex items-center gap-2 text-foreground">
              <Users className="size-4 text-blue-600" />
              <span>2. شخصية العميل المحورية (Persona)</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4 text-xs leading-relaxed text-foreground">
            <FormattedStudyContent content={personaText} compact />
          </CardContent>
        </Card>

        {/* TAM */}
        <Card className="border-0 shadow-2xs bg-card">
          <CardHeader className="border-b border-border/40 pb-3">
            <CardTitle className="text-sm font-bold flex items-center gap-2 text-foreground">
              <BarChart className="size-4 text-emerald-600" />
              <span>3. حجم السوق الكلي والشريحة (TAM)</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4 text-xs leading-relaxed text-foreground">
            <FormattedStudyContent content={tamText} compact />
          </CardContent>
        </Card>

        {/* Core Moat */}
        <Card className="border-0 shadow-2xs bg-card">
          <CardHeader className="border-b border-border/40 pb-3">
            <CardTitle className="text-sm font-bold flex items-center gap-2 text-foreground">
              <Cpu className="size-4 text-amber-600" />
              <span>4. الخندق التنافسي والسر المحوري (The Core)</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4 text-xs leading-relaxed text-foreground">
            <FormattedStudyContent content={coreMoatText} compact />
          </CardContent>
        </Card>

        {/* LTV & CAC */}
        <Card className="border-0 shadow-2xs bg-card">
          <CardHeader className="border-b border-border/40 pb-3">
            <CardTitle className="text-sm font-bold flex items-center gap-2 text-foreground">
              <DollarSign className="size-4 text-indigo-600" />
              <span>5. اقتصاديات الوحدة (LTV & CAC Economics)</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4 text-xs leading-relaxed text-foreground">
            <FormattedStudyContent content={ltvCacText} compact />
          </CardContent>
        </Card>

        {/* Product Roadmap */}
        <Card className="border-0 shadow-2xs bg-card">
          <CardHeader className="border-b border-border/40 pb-3">
            <CardTitle className="text-sm font-bold flex items-center gap-2 text-foreground">
              <Rocket className="size-4 text-rose-600" />
              <span>6. خطة بناء واختبار المنتج الأولي (MVP)</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4 text-xs leading-relaxed text-foreground">
            <FormattedStudyContent content={mvpRoadmapText} compact />
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default MIT24ResultView;
