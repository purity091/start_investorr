import React from 'react';
import { CheckCircle2, ClipboardList, Share2 } from 'lucide-react';

import { Badge } from '@/components/ui/Badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { FormattedStudyContent } from '@/components/ui/FormattedStudyContent';
import { answerKey, PRO_STEPS } from '@/features/easy-mode/SmartBeginnerPro';
import { useProjectWorkspace } from '@/features/workspace/ProjectWorkspaceContext';

import { ShareProjectButton } from './ShareProjectButton';

interface ProResultViewProps {
  onBackToEdit?: () => void;
  onNavigateTab?: (tab: string) => void;
}

type AnswerValue = unknown;
type Answers = Record<string, AnswerValue>;

const EMPTY_MESSAGE = 'لم يتم إدخال بيانات لهذا الحقل بعد';

function displayValue(value: AnswerValue) {
  if (Array.isArray(value)) {
    return value
      .filter((item) => item !== null && item !== undefined && String(item).trim())
      .map((item) => String(item).trim())
      .join('، ');
  }

  if (typeof value === 'string') return value.trim();
  if (typeof value === 'number' || typeof value === 'boolean') return String(value);
  return '';
}

export const ProResultView: React.FC<ProResultViewProps> = () => {
  const { workspace, activeProjectId } = useProjectWorkspace();
  const profile = workspace.profile;
  const answers = (workspace.feasibilityModels?.easy?.answers || {}) as Answers;

  const projectName = displayValue(answers[answerKey('executive_summary', 'name')]) || profile.name || 'دراسة جدوى المشروع';
  const projectPitch = displayValue(answers[answerKey('executive_summary', 'one_liner')]);
  const totalFields = PRO_STEPS.reduce((total, step) => total + step.fields.length, 0);
  const filledFields = PRO_STEPS.reduce(
    (total, step) => total + step.fields.filter((field) => displayValue(answers[answerKey(step.id, field.id)])).length,
    0,
  );
  const completion = totalFields ? Math.round((filledFields / totalFields) * 100) : 0;

  const summaryItems = [
    ['الرؤية', displayValue(answers[answerKey('executive_summary', 'vision')])],
    ['العميل الأساسي', displayValue(answers[answerKey('target_customer', 'primary_persona')])],
    ['عرض القيمة', displayValue(answers[answerKey('product_operations', 'uvp')])],
    ['نموذج الإيرادات', displayValue(answers[answerKey('financial_model', 'revenue_model')])],
  ].filter(([, value]) => value);

  return (
    <div dir="rtl" className="mx-auto min-h-screen max-w-6xl space-y-6 bg-background px-3 py-6 text-right font-sans sm:px-6">
      <div className="flex flex-col gap-4 rounded-2xl bg-card p-5 shadow-2xs sm:flex-row sm:items-center sm:justify-between sm:p-7">
        <div className="space-y-2">
          <Badge variant="secondary" className="border-0 bg-amber-500/10 text-amber-700 dark:text-amber-400">
            الدراسة الاحترافية
          </Badge>
          <h1 className="text-2xl font-black text-foreground sm:text-3xl">{projectName}</h1>
          {projectPitch && <p className="max-w-3xl text-sm leading-7 text-muted-foreground">{projectPitch}</p>}
        </div>
        <ShareProjectButton projectId={activeProjectId} title={projectName} />
      </div>

      <Card className="border-0 bg-primary/[0.04] shadow-2xs">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base font-black">
            <ClipboardList className="size-5 text-primary" />
            ملخص سريع قبل التفاصيل
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl bg-background p-4 shadow-2xs">
              <p className="text-xs text-muted-foreground">اكتمال المدخلات</p>
              <p className="mt-1 text-2xl font-black text-primary">{completion}%</p>
            </div>
            <div className="rounded-xl bg-background p-4 shadow-2xs">
              <p className="text-xs text-muted-foreground">الحقول المكتملة</p>
              <p className="mt-1 text-2xl font-black text-foreground">{filledFields} / {totalFields}</p>
            </div>
            <div className="rounded-xl bg-background p-4 shadow-2xs">
              <p className="text-xs text-muted-foreground">الأقسام</p>
              <p className="mt-1 text-2xl font-black text-foreground">{PRO_STEPS.length}</p>
            </div>
            <div className="rounded-xl bg-background p-4 shadow-2xs">
              <p className="text-xs text-muted-foreground">حالة الدراسة</p>
              <p className="mt-1 text-sm font-black text-emerald-600">{completion === 100 ? 'مكتملة' : 'قيد الاستكمال'}</p>
            </div>
          </div>

          {summaryItems.length > 0 && (
            <div className="grid gap-3 md:grid-cols-2">
              {summaryItems.map(([label, value]) => (
                <div key={label} className="rounded-xl bg-background p-4 shadow-2xs">
                  <p className="mb-1 text-xs font-bold text-muted-foreground">{label}</p>
                  <FormattedStudyContent content={value} compact />
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <div className="space-y-5">
        {PRO_STEPS.map((step) => {
          const Icon = step.icon;
          const completed = step.fields.filter((field) => displayValue(answers[answerKey(step.id, field.id)])).length;
          const options = displayValue(answers[`${step.id}.options`]);

          return (
            <Card key={step.id} className="border-0 bg-card shadow-2xs">
              <CardHeader className="gap-3 pb-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-3">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon className="size-5" />
                    </div>
                    <div>
                      <CardTitle className="text-base font-black">{step.title}</CardTitle>
                      <p className="mt-1 text-xs leading-6 text-muted-foreground">{step.description}</p>
                    </div>
                  </div>
                  <Badge variant="secondary" className="w-fit border-0 bg-muted text-xs">
                    {completed} / {step.fields.length} مكتمل
                  </Badge>
                </div>
                {options && (
                  <div className="rounded-xl bg-muted/40 px-4 py-3 text-xs leading-6">
                    <span className="font-bold text-foreground">الاختيارات المحددة: </span>
                    <span className="text-muted-foreground">{options}</span>
                  </div>
                )}
              </CardHeader>

              <CardContent className="grid gap-3 md:grid-cols-2">
                {step.fields.map((field) => {
                  const value = displayValue(answers[answerKey(step.id, field.id)]);
                  return (
                    <div key={field.id} className="rounded-xl bg-muted/25 p-4 shadow-2xs">
                      <div className="mb-2 flex items-start justify-between gap-2">
                        <p className="text-xs font-black text-foreground">{field.label}</p>
                        {value ? <CheckCircle2 className="size-4 shrink-0 text-emerald-600" /> : <span className="text-[10px] text-muted-foreground">فارغ</span>}
                      </div>
                      {value ? (
                        <FormattedStudyContent content={value} compact />
                      ) : (
                        <p className="text-xs leading-6 text-muted-foreground">{EMPTY_MESSAGE}</p>
                      )}
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="flex items-center justify-center gap-2 rounded-xl bg-muted/30 p-4 text-xs text-muted-foreground">
        <Share2 className="size-4" />
        يمكنك مشاركة هذه الدراسة مباشرة من زر المشاركة في أعلى الصفحة.
      </div>
    </div>
  );
};

export default ProResultView;
