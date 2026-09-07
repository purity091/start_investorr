import React from 'react';
import { useProjectWorkspace } from '@/features/workspace/ProjectWorkspaceContext';
import { FormattedStudyContent } from '@/components/ui/FormattedStudyContent';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { ShareProjectButton } from './ShareProjectButton';
import { 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Target, 
  Users, 
  DollarSign, 
  Zap, 
  Building2,
  TrendingUp,
} from 'lucide-react';

interface FamilyResultViewProps {
  onBackToEdit?: () => void;
  onNavigateTab?: (tab: string) => void;
}

export const FamilyResultView: React.FC<FamilyResultViewProps> = ({ onBackToEdit, onNavigateTab }) => {
  const { workspace, activeProjectId } = useProjectWorkspace();
  const profile = workspace.profile;
  const familyModel = workspace.feasibilityModels?.family || workspace.feasibilityModels?.easy || {};
  const familyData = (familyModel.answers || familyModel) as Record<string, unknown>;

  const getAnswer = (key: string, fallback: string) => {
    const val = familyData[key];
    if (typeof val === 'string' && val.trim()) return val;
    return fallback;
  };

  const projectName = profile.name || profile.opportunityTitle || 'مشروع جديد';
  const sector = profile.sectorLabel || profile.sectorGroup || 'السلع والخدمات الرقمية';
  const market = profile.countryLabel || 'السوق المحلي';

  const problemText = getAnswer('problem', profile.opportunitySummary || 'لم يتم إدخال تفاصيل المشكلة بعد.');
  const customerText = getAnswer('targetCustomer', 'عملاء مستهدفون يبحثون عن حل مبسط وسريع.');
  const solutionText = getAnswer('solution', 'تقديم منتج أو خدمة رقمية سهلة الاستخدام تلبّي احتياج العميل مباشرة.');
  const monetizationText = getAnswer('monetization', 'رسوم اشتراك شهري أو نسبة مئوية عن كل معاملة.');
  const nextStepsText = getAnswer('nextSteps', 'اختبار الفكرة مع 10 عملاء محتملين وصياغة النموذج الاحترافي.');

  return (
    <div dir="rtl" className="min-h-screen bg-background px-3 sm:px-6 py-6 space-y-6 max-w-6xl mx-auto text-right font-sans">
      {/* Top Header Actions (Hidden in Print) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/40 pb-4">
        <div className="flex items-center gap-3">
          <div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="bg-primary/10 text-primary font-bold border-0 text-[11px]">
                النموذج السهل
              </Badge>
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-foreground mt-1">{projectName}</h1>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <ShareProjectButton projectId={activeProjectId} title={projectName} />
        </div>
      </div>

      {/* Hero Overview Card */}
      <div className="rounded-2xl border-0 bg-linear-to-br from-primary/10 via-primary/5 to-background p-6 sm:p-8 shadow-2xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-primary/10 pb-4">
          <div className="flex items-center gap-3">
            <div className="size-12 rounded-xl bg-primary text-primary-foreground flex items-center justify-center shadow-2xs">
              <Sparkles className="size-6" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-foreground">{projectName}</h2>
              <p className="text-xs text-muted-foreground mt-0.5">{sector} · {market}</p>
            </div>
          </div>
          <Badge className="bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-0 px-3 py-1 font-bold text-xs">
            جاهز للاستعراض والنقاش 🚀
          </Badge>
        </div>

        {/* Quick KPI Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          <div className="rounded-xl bg-background/80 p-3 text-right shadow-2xs border-0">
            <p className="text-[11px] font-bold text-muted-foreground flex items-center gap-1">
              <Building2 className="size-3.5 text-primary" />
              القطاع
            </p>
            <p className="text-xs font-extrabold text-foreground truncate mt-1">{sector}</p>
          </div>

          <div className="rounded-xl bg-background/80 p-3 text-right shadow-2xs border-0">
            <p className="text-[11px] font-bold text-muted-foreground flex items-center gap-1">
              <Users className="size-3.5 text-primary" />
              السوق المستهدف
            </p>
            <p className="text-xs font-extrabold text-foreground truncate mt-1">{market}</p>
          </div>

          <div className="rounded-xl bg-background/80 p-3 text-right shadow-2xs border-0">
            <p className="text-[11px] font-bold text-muted-foreground flex items-center gap-1">
              <DollarSign className="size-3.5 text-primary" />
              نموذج الإيراد
            </p>
            <p className="text-xs font-extrabold text-foreground truncate mt-1">اشتراك / رسوم</p>
          </div>

          <div className="rounded-xl bg-background/80 p-3 text-right shadow-2xs border-0">
            <p className="text-[11px] font-bold text-muted-foreground flex items-center gap-1">
              <CheckCircle2 className="size-3.5 text-emerald-500" />
              حالة الجاهزية
            </p>
            <p className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400 truncate mt-1">مكتمل مبدئياً</p>
          </div>
        </div>
      </div>

      {/* Main Content Sections Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Card 1: Problem & Challenge */}
        <Card className="border-0 shadow-2xs bg-card">
          <CardHeader className="border-b border-border/40 pb-3">
            <CardTitle className="text-sm font-bold flex items-center gap-2 text-foreground">
              <Target className="size-4 text-rose-500" />
              <span>المشكلة والاحتياج الأساسي</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4 text-xs leading-relaxed text-foreground">
            <FormattedStudyContent content={problemText} compact />
          </CardContent>
        </Card>

        {/* Card 2: Solution & Value */}
        <Card className="border-0 shadow-2xs bg-card">
          <CardHeader className="border-b border-border/40 pb-3">
            <CardTitle className="text-sm font-bold flex items-center gap-2 text-foreground">
              <Sparkles className="size-4 text-amber-500" />
              <span>الحل والقيمة المقترحة</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4 text-xs leading-relaxed text-foreground">
            <FormattedStudyContent content={solutionText} compact />
          </CardContent>
        </Card>

        {/* Card 3: Target Customer */}
        <Card className="border-0 shadow-2xs bg-card">
          <CardHeader className="border-b border-border/40 pb-3">
            <CardTitle className="text-sm font-bold flex items-center gap-2 text-foreground">
              <Users className="size-4 text-blue-500" />
              <span>العميل المستهدف</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4 text-xs leading-relaxed text-foreground">
            <FormattedStudyContent content={customerText} compact />
          </CardContent>
        </Card>

        {/* Card 4: Monetization & Revenue Model */}
        <Card className="border-0 shadow-2xs bg-card">
          <CardHeader className="border-b border-border/40 pb-3">
            <CardTitle className="text-sm font-bold flex items-center gap-2 text-foreground">
              <DollarSign className="size-4 text-emerald-500" />
              <span>نموذج تحقيق الدخل والأرباح</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4 text-xs leading-relaxed text-foreground">
            <FormattedStudyContent content={monetizationText} compact />
          </CardContent>
        </Card>
      </div>

      {/* Action Plan & Next Steps */}
      <Card className="border-0 shadow-2xs bg-card">
        <CardHeader className="border-b border-border/40 pb-3">
          <CardTitle className="text-sm font-bold flex items-center gap-2 text-foreground">
            <TrendingUp className="size-4 text-indigo-500" />
            <span>الخطوات التنفيذية القادمة</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-4 text-xs leading-relaxed text-foreground">
          <FormattedStudyContent content={nextStepsText} compact />
        </CardContent>
      </Card>
    </div>
  );
};

export default FamilyResultView;
