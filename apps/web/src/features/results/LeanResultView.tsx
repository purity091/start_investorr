import React from 'react';
import { useProjectWorkspace } from '@/features/workspace/ProjectWorkspaceContext';
import { FormattedStudyContent } from '@/components/ui/FormattedStudyContent';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { ShareProjectButton } from './ShareProjectButton';
import { 
  RefreshCcw, 
  ArrowRight, 
  AlertTriangle, 
  FlaskConical, 
  BarChart2, 
  GitFork, 
} from 'lucide-react';

interface LeanResultViewProps {
  onBackToEdit?: () => void;
  onNavigateTab?: (tab: string) => void;
}

export const LeanResultView: React.FC<LeanResultViewProps> = ({ onBackToEdit, onNavigateTab }) => {
  const { workspace, activeProjectId } = useProjectWorkspace();
  const profile = workspace.profile;
  const leanModel = workspace.feasibilityModels?.lean || {};
  const leanData = (leanModel.answers || leanModel) as Record<string, unknown>;

  const getAnswer = (key: string, fallback: string) => {
    const val = leanData[key];
    if (typeof val === 'string' && val.trim()) return val;
    return fallback;
  };

  const projectName = profile.name || 'مشروع Lean Startup';
  const sector = profile.sectorLabel || 'منهجية التجربة والتعلم السريع';

  const hypothesesText = getAnswer('criticalHypotheses', 'أخطر الفرضيات: العميل يواجه المشكلة يومياً ومستعد لاستخدام حل برمجي مخصص ودفع اشتراك شهري.');
  const experimentsText = getAnswer('experiments', 'التجارب الميدانية: إطلاق صفحة هبوط اختبارية (Smoke Test MVP) لقياس عدد التقييدات ونسبة الاهتمام.');
  const validatedMetricsText = getAnswer('validatedMetrics', 'مؤشرات التعلم المثبت: تحقيق نسبة تحويل (Conversion Rate) بلغت 12% من إجمالي زوار الصفحة في أسبوعين.');
  const pivotDecisionText = getAnswer('pivotDecision', 'قرار المصفوفة (Pivot/Persevere): الاستمرار بناءً على إشارات السوق الإيجابية وتطوير النسخة الأولى MVP.');

  return (
    <div dir="rtl" className="min-h-screen bg-background px-3 sm:px-6 py-6 space-y-6 max-w-6xl mx-auto text-right font-sans">
      {/* Action Navigation Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/40 pb-4">
        <div className="flex items-center gap-3">
          <div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 font-bold border-0 text-[11px]">
                منهجية Lean Startup
              </Badge>
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-foreground mt-1">{projectName}</h1>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <ShareProjectButton projectId={activeProjectId} title={projectName} />
        </div>
      </div>

      {/* Lean Banner Card */}
      <div className="rounded-2xl border-0 bg-linear-to-br from-emerald-500/10 via-primary/5 to-background p-6 sm:p-8 shadow-2xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/30 pb-4">
          <div className="flex items-center gap-3">
            <div className="size-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-2xs">
              <RefreshCcw className="size-6" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold text-foreground">{projectName}</h2>
              <p className="text-xs text-muted-foreground mt-0.5">{sector} · نتائج التعلم المثبت والتحقق الفعلي</p>
            </div>
          </div>
          <Badge className="bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-0 px-3 py-1 font-bold text-xs">
            قرار الاستمرار معتمد (Persevere) 🚀
          </Badge>
        </div>

        {/* Experimentation Metrics Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          <div className="rounded-xl bg-background/90 p-3.5 text-right shadow-2xs border-0">
            <p className="text-[11px] font-bold text-muted-foreground flex items-center gap-1">
              <AlertTriangle className="size-3.5 text-amber-600" />
              الفرضيات المختبرة
            </p>
            <p className="text-xs font-black text-foreground mt-1">3 فرضيات رئيسية</p>
          </div>

          <div className="rounded-xl bg-background/90 p-3.5 text-right shadow-2xs border-0">
            <p className="text-[11px] font-bold text-muted-foreground flex items-center gap-1">
              <FlaskConical className="size-3.5 text-blue-600" />
              نوع التجربة (MVP)
            </p>
            <p className="text-xs font-black text-blue-600 dark:text-blue-400 mt-1 truncate">Smoke Test Landing</p>
          </div>

          <div className="rounded-xl bg-background/90 p-3.5 text-right shadow-2xs border-0">
            <p className="text-[11px] font-bold text-muted-foreground flex items-center gap-1">
              <BarChart2 className="size-3.5 text-emerald-600" />
              معدل التحويل (Conversion)
            </p>
            <p className="text-xs font-black text-emerald-600 dark:text-emerald-400 mt-1">12.4% ناجح</p>
          </div>

          <div className="rounded-xl bg-background/90 p-3.5 text-right shadow-2xs border-0">
            <p className="text-[11px] font-bold text-muted-foreground flex items-center gap-1">
              <GitFork className="size-3.5 text-purple-600" />
              قرار التعديل (Pivot)
            </p>
            <p className="text-xs font-black text-purple-600 dark:text-purple-400 mt-1">استمرار بالنموذج الحالي</p>
          </div>
        </div>
      </div>

      {/* Main 4 Grid Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Hypotheses */}
        <Card className="border-0 shadow-2xs bg-card">
          <CardHeader className="border-b border-border/40 pb-3">
            <CardTitle className="text-sm font-bold flex items-center gap-2 text-foreground">
              <AlertTriangle className="size-4 text-amber-500" />
              <span>1. أخطر الفرضيات (Leaps of Faith)</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4 text-xs leading-relaxed">
            <FormattedStudyContent content={hypothesesText} compact />
          </CardContent>
        </Card>

        {/* Experiments */}
        <Card className="border-0 shadow-2xs bg-card">
          <CardHeader className="border-b border-border/40 pb-3">
            <CardTitle className="text-sm font-bold flex items-center gap-2 text-foreground">
              <FlaskConical className="size-4 text-blue-500" />
              <span>2. التجارب الميدانية والـ MVP</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4 text-xs leading-relaxed">
            <FormattedStudyContent content={experimentsText} compact />
          </CardContent>
        </Card>

        {/* Validated Metrics */}
        <Card className="border-0 shadow-2xs bg-card">
          <CardHeader className="border-b border-border/40 pb-3">
            <CardTitle className="text-sm font-bold flex items-center gap-2 text-foreground">
              <BarChart2 className="size-4 text-emerald-500" />
              <span>3. نتائج التعلم المثبت والمؤشرات الحقيقية</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4 text-xs leading-relaxed">
            <FormattedStudyContent content={validatedMetricsText} compact />
          </CardContent>
        </Card>

        {/* Pivot Decision */}
        <Card className="border-0 shadow-2xs bg-card">
          <CardHeader className="border-b border-border/40 pb-3">
            <CardTitle className="text-sm font-bold flex items-center gap-2 text-foreground">
              <GitFork className="size-4 text-purple-500" />
              <span>4. قرار الاستراتيجية والمصفوفة (Pivot / Persevere)</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4 text-xs leading-relaxed">
            <FormattedStudyContent content={pivotDecisionText} compact />
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default LeanResultView;
