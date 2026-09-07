import React from 'react';
import { useProjectWorkspace } from '@/features/workspace/ProjectWorkspaceContext';
import { FormattedStudyContent } from '@/components/ui/FormattedStudyContent';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { ShareProjectButton } from './ShareProjectButton';
import { 
  LayoutGrid, 
  ArrowRight, 
  Handshake, 
  Zap, 
  Boxes, 
  Sparkles, 
  HeartHandshake, 
  Truck, 
  Users, 
  Receipt, 
  Coins
} from 'lucide-react';

interface BMCResultViewProps {
  onBackToEdit?: () => void;
  onNavigateTab?: (tab: string) => void;
}

export const BMCResultView: React.FC<BMCResultViewProps> = ({ onBackToEdit, onNavigateTab }) => {
  const { workspace, activeProjectId: currentWorkspaceProjectId } = useProjectWorkspace();
  const profile = workspace.profile;
  const bmcModel = (workspace.feasibilityModels?.bmc || {}) as {
    projects?: Array<{
      id: string;
      brief?: { name?: string; ideaSummary?: string; problem?: string; offering?: string; targetCustomer?: string; market?: string };
      data?: Record<string, Array<{ id?: string; question?: string; answer?: string }>>;
    }>;
    activeProjectId?: string;
    answers?: Record<string, unknown>;
    data?: Record<string, unknown>;
  };

  const bmcProjects = bmcModel.projects || [];
  const targetProjectId = bmcModel.activeProjectId || currentWorkspaceProjectId;

  const bmcProject =
    bmcProjects.find((p) => p.id === targetProjectId) ||
    bmcProjects.find((p) => p.brief?.name && profile?.name && p.brief.name.trim() === profile.name.trim()) ||
    (bmcProjects.length > 0 ? bmcProjects[bmcProjects.length - 1] : null);

  const bmcData = bmcProject?.data || bmcModel.data || bmcModel.answers || bmcModel;

  const getBlockSummary = (key: string, fallback: string) => {
    const rawVal = (bmcData as Record<string, unknown>)?.[key];
    if (typeof rawVal === 'string' && rawVal.trim()) return rawVal;
    if (Array.isArray(rawVal) && rawVal.length > 0) {
      const answers = rawVal
        .map((q: unknown) => {
          if (typeof q === 'string') return q;
          if (q && typeof q === 'object') {
            const item = q as Record<string, unknown>;
            return [item.answer, item.text, item.content, item.question].find(
              (value): value is string => typeof value === 'string' && value.trim().length > 0,
            ) || '';
          }
          return '';
        })
        .filter((a) => typeof a === 'string' && a.trim().length > 0);
      if (answers.length > 0) return answers.join('\n\n');
    }
    return fallback;
  };

  const projectName = profile.name || bmcProject?.brief?.name || 'مشروع نموذج العمل BMC';
  const sector = profile.sectorLabel || 'نموذج أعمال تجاري';

  const keyPartners = getBlockSummary('keyPartners', 'الشركاء المستهدفون والموردون الأساسيون لضمان جودة واستمرارية الخدمة.');
  const keyActivities = getBlockSummary('keyActivities', 'الأنشطة اليومية المحورية: تطوير المنتج، التسويق، وإدارة العمليات.');
  const keyResources = getBlockSummary('keyResources', 'الموارد الحيوية: البنية التحتية البرمجية، الفريق التشغيلي، ورأس المال.');
  const valuePropositions = getBlockSummary('valuePropositions', 'القيمة الفريدة: توفير حل متكامل وسريع يوفر الوقت والجهد للعميل.');
  const customerRelationships = getBlockSummary('customerRelationships', 'طبيعة العلاقة: دعم فني مباشر، خدمة ذاتية، ومتابعة دورية.');
  const channels = getBlockSummary('channels', 'قنوات التوزيع: التسويق الرقمي، المتجر الإلكتروني، والشراكات المباشرة.');
  const customerSegments = getBlockSummary('customerSegments', 'شرائح العملاء: الشركات الصغيرة والمتوسطة والأفراد المستهدفون.');
  const costStructure = getBlockSummary('costStructure', 'هيكل التكاليف: التكاليف التشغيلية، الخوادم السحابية، والتسويق.');
  const revenueStreams = getBlockSummary('revenueStreams', 'مصادر الإيراد: اشتراكات شهرية/سنوية ورسوم تقديم الخدمات.');

  return (
    <div dir="rtl" className="min-h-screen bg-background px-3 sm:px-6 py-6 space-y-6 max-w-7xl mx-auto text-right font-sans">
      {/* Action Navigation Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/40 pb-4">
        <div className="flex items-center gap-3">
          <div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 font-bold border-0 text-[11px]">
                بناء نموذج العمل (BMC Canvas)
              </Badge>
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-foreground mt-1">{projectName}</h1>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <ShareProjectButton projectId={targetProjectId} title={projectName} />
        </div>
      </div>

      {/* Hero Canvas Card */}
      <div className="rounded-2xl border-0 bg-linear-to-br from-cyan-500/10 via-primary/5 to-background p-6 sm:p-8 shadow-2xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/30 pb-4">
          <div className="flex items-center gap-3">
            <div className="size-12 rounded-xl bg-cyan-600 text-white flex items-center justify-center shadow-2xs">
              <LayoutGrid className="size-6" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold text-foreground">{projectName}</h2>
              <p className="text-xs text-muted-foreground mt-0.5">{sector} · نموذج العمل التجاري المتكامل</p>
            </div>
          </div>
          <Badge className="bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-0 px-3 py-1 font-bold text-xs">
            اللوحة جاهزة للعرض الريادي 🎯
          </Badge>
        </div>
      </div>

      {/* Official 9-Box Business Model Canvas Grid */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {/* Box 1: Key Partners */}
        <Card className="border-0 shadow-2xs bg-card md:col-span-1">
          <CardHeader className="border-b border-border/40 pb-2.5">
            <CardTitle className="text-xs font-bold flex items-center gap-1.5 text-foreground">
              <Handshake className="size-3.5 text-blue-500" />
              <span>1. الشركاء الرئيسيون</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-3 text-xs leading-relaxed">
            <FormattedStudyContent content={keyPartners} compact />
          </CardContent>
        </Card>

        {/* Box 2 & 3: Key Activities & Key Resources */}
        <div className="md:col-span-1 space-y-4">
          <Card className="border-0 shadow-2xs bg-card">
            <CardHeader className="border-b border-border/40 pb-2.5">
              <CardTitle className="text-xs font-bold flex items-center gap-1.5 text-foreground">
                <Zap className="size-3.5 text-amber-500" />
                <span>2. الأنشطة الرئيسية</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-3 text-xs leading-relaxed">
              <FormattedStudyContent content={keyActivities} compact />
            </CardContent>
          </Card>

          <Card className="border-0 shadow-2xs bg-card">
            <CardHeader className="border-b border-border/40 pb-2.5">
              <CardTitle className="text-xs font-bold flex items-center gap-1.5 text-foreground">
                <Boxes className="size-3.5 text-purple-500" />
                <span>3. الموارد الرئيسية</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-3 text-xs leading-relaxed">
              <FormattedStudyContent content={keyResources} compact />
            </CardContent>
          </Card>
        </div>

        {/* Box 4: Value Propositions */}
        <Card className="border-0 shadow-2xs bg-card md:col-span-1">
          <CardHeader className="border-b border-border/40 pb-2.5">
            <CardTitle className="text-xs font-bold flex items-center gap-1.5 text-foreground">
              <Sparkles className="size-3.5 text-emerald-500" />
              <span>4. القيمة المقترحة</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-3 text-xs leading-relaxed">
            <FormattedStudyContent content={valuePropositions} compact />
          </CardContent>
        </Card>

        {/* Box 5 & 6: Customer Relationships & Channels */}
        <div className="md:col-span-1 space-y-4">
          <Card className="border-0 shadow-2xs bg-card">
            <CardHeader className="border-b border-border/40 pb-2.5">
              <CardTitle className="text-xs font-bold flex items-center gap-1.5 text-foreground">
                <HeartHandshake className="size-3.5 text-rose-500" />
                <span>5. علاقات العملاء</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-3 text-xs leading-relaxed">
              <FormattedStudyContent content={customerRelationships} compact />
            </CardContent>
          </Card>

          <Card className="border-0 shadow-2xs bg-card">
            <CardHeader className="border-b border-border/40 pb-2.5">
              <CardTitle className="text-xs font-bold flex items-center gap-1.5 text-foreground">
                <Truck className="size-3.5 text-indigo-500" />
                <span>6. القنوات والتوزيع</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-3 text-xs leading-relaxed">
              <FormattedStudyContent content={channels} compact />
            </CardContent>
          </Card>
        </div>

        {/* Box 7: Customer Segments */}
        <Card className="border-0 shadow-2xs bg-card md:col-span-1">
          <CardHeader className="border-b border-border/40 pb-2.5">
            <CardTitle className="text-xs font-bold flex items-center gap-1.5 text-foreground">
              <Users className="size-3.5 text-cyan-500" />
              <span>7. شرائح العملاء</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-3 text-xs leading-relaxed">
            <FormattedStudyContent content={customerSegments} compact />
          </CardContent>
        </Card>
      </div>

      {/* Bottom Financial Grid: Costs & Revenues */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="border-0 shadow-2xs bg-card">
          <CardHeader className="border-b border-border/40 pb-3">
            <CardTitle className="text-sm font-bold flex items-center gap-2 text-foreground">
              <Receipt className="size-4 text-rose-600" />
              <span>8. هيكل التكاليف (Cost Structure)</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4 text-xs leading-relaxed">
            <FormattedStudyContent content={costStructure} compact />
          </CardContent>
        </Card>

        <Card className="border-0 shadow-2xs bg-card">
          <CardHeader className="border-b border-border/40 pb-3">
            <CardTitle className="text-sm font-bold flex items-center gap-2 text-foreground">
              <Coins className="size-4 text-emerald-600" />
              <span>9. مصادر الإيرادات (Revenue Streams)</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4 text-xs leading-relaxed">
            <FormattedStudyContent content={revenueStreams} compact />
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default BMCResultView;
