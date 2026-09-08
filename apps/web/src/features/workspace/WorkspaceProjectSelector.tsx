import React, { useEffect, useState } from 'react';
import { ArrowLeft, BriefcaseBusiness, Loader2, Plus, RefreshCw } from 'lucide-react';

import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useAuth } from '@/features/auth/AuthContext';
import { getProjectWorkspacePath } from '@/features/workspace/workspaceNavigation';
import { supabase } from '@/lib/supabase';

type WorkspaceProjectRow = {
  id: string;
  project_title: string | null;
  sector_label: string | null;
  current_stage: string | null;
  readiness_score: number | null;
  validation_score: number | null;
  execution_score: number | null;
  updated_at: string | null;
};

const STAGE_LABELS: Record<string, string> = {
  discovery: 'اكتشاف',
  analysis: 'تحليل',
  decision: 'قرار',
  planning: 'تخطيط',
  execution: 'تنفيذ',
};

const formatDate = (value: string | null) => {
  if (!value) return '—';

  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? '—' : date.toLocaleDateString('ar-SA-u-nu-latn');
};

export const WorkspaceProjectSelector: React.FC<{
  setActiveTab: (tab: string, options?: { replace?: boolean; path?: string }) => void;
}> = ({ setActiveTab }) => {
  const { user, loading: authLoading } = useAuth();
  const [projects, setProjects] = useState<WorkspaceProjectRow[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadToken, setReloadToken] = useState(0);

  useEffect(() => {
    if (authLoading) return;

    let cancelled = false;
    const loadProjects = async () => {
      if (!user?.id) {
        if (!cancelled) {
          setProjects([]);
          setIsLoading(false);
        }
        return;
      }

      setIsLoading(true);
      setError(null);

      const { data, error: queryError } = await supabase
        .from('business_canvas')
        .select('id, project_title, sector_label, current_stage, readiness_score, validation_score, execution_score, updated_at')
        .eq('user_id', user.id)
        .is('deleted_at', null)
        .order('updated_at', { ascending: false })
        .limit(100);

      if (cancelled) return;

      if (queryError) {
        setProjects([]);
        setError('تعذر تحميل مشاريعك الآن. حاول إعادة المحاولة.');
      } else {
        setProjects((data || []) as WorkspaceProjectRow[]);
      }

      setIsLoading(false);
    };

    void loadProjects();
    return () => {
      cancelled = true;
    };
  }, [authLoading, reloadToken, user?.id]);

  const openWorkspace = (projectId: string) => {
    setActiveTab('project-workspace', { path: getProjectWorkspacePath(projectId) });
  };

  return (
    <main dir="rtl" className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-5 px-3 py-5 text-right sm:px-6 sm:py-8 lg:px-8">
      <header className="flex flex-col gap-3 rounded-2xl bg-card p-5 shadow-2xs sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="min-w-0">
          <div className="mb-2 flex items-center gap-2">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <BriefcaseBusiness className="size-5" />
            </div>
            <Badge variant="secondary" className="border-0 bg-primary/10 text-primary">الوصول السريع</Badge>
          </div>
          <h1 className="text-2xl font-black tracking-tight text-foreground sm:text-3xl">مساحة المشروع</h1>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-muted-foreground">
            اختر المشروع الذي تريد متابعته لفتح مساحته ومراجعة مرحلته وخطوات التنفيذ القادمة.
          </p>
        </div>
        <Button type="button" variant="outline" size="sm" className="w-full shrink-0 gap-2 border-0 bg-muted/40 font-bold sm:w-auto" onClick={() => setActiveTab('new-plan')}>
          <Plus className="size-4" />
          إنشاء مشروع جديد
        </Button>
      </header>

      {authLoading || isLoading ? (
        <Card className="border-0 shadow-2xs">
          <CardContent className="flex min-h-52 items-center justify-center gap-2 text-sm font-bold text-muted-foreground">
            <Loader2 className="size-5 animate-spin text-primary" />
            جاري تحميل مشاريعك...
          </CardContent>
        </Card>
      ) : error ? (
        <Card className="border-0 shadow-2xs">
          <CardContent className="flex min-h-52 flex-col items-center justify-center gap-3 text-center">
            <p className="text-base font-black text-foreground">تعذر تحميل المشاريع</p>
            <p className="text-sm text-muted-foreground">{error}</p>
            <Button type="button" size="sm" variant="outline" className="gap-2 border-0 bg-muted/40" onClick={() => setReloadToken((value) => value + 1)}>
              <RefreshCw className="size-4" />
              إعادة المحاولة
            </Button>
          </CardContent>
        </Card>
      ) : projects.length === 0 ? (
        <Card className="border-0 shadow-2xs">
          <CardContent className="flex min-h-52 flex-col items-center justify-center gap-3 px-6 text-center">
            <BriefcaseBusiness className="size-10 text-muted-foreground" />
            <p className="text-base font-black text-foreground">لا توجد مشاريع محفوظة بعد</p>
            <p className="max-w-md text-sm leading-7 text-muted-foreground">أنشئ مشروعك الأول، ثم عد إلى هذه الصفحة لفتح مساحة العمل الخاصة به.</p>
            <Button type="button" size="sm" className="gap-2" onClick={() => setActiveTab('new-plan')}>
              <Plus className="size-4" />
              إنشاء مشروع جديد
            </Button>
          </CardContent>
        </Card>
      ) : (
        <Card className="border-0 shadow-2xs">
          <CardHeader className="gap-1 p-4 sm:p-5">
            <CardTitle className="text-lg font-black">مشاريعك</CardTitle>
            <p className="text-xs font-medium text-muted-foreground">اضغط على «فتح مساحة العمل» للانتقال إلى المشروع المطلوب.</p>
          </CardHeader>
          <CardContent className="p-0">
            <Table containerClassName="rounded-none border-0 bg-card shadow-none" className="min-w-[850px]">
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="min-w-[240px]">المشروع</TableHead>
                  <TableHead>القطاع</TableHead>
                  <TableHead>المرحلة</TableHead>
                  <TableHead className="text-center">الجاهزية</TableHead>
                  <TableHead className="text-center">التحقق</TableHead>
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
                      <Badge variant="secondary" className="rounded-md border-0 bg-muted/60 text-[10px]">{STAGE_LABELS[project.current_stage || ''] || 'مسودة'}</Badge>
                    </TableCell>
                    <TableCell className="text-center font-bold tabular-nums">{project.readiness_score ?? 0}%</TableCell>
                    <TableCell className="text-center font-bold tabular-nums">{project.validation_score ?? 0}%</TableCell>
                    <TableCell className="text-xs font-medium tabular-nums text-muted-foreground">{formatDate(project.updated_at)}</TableCell>
                    <TableCell className="text-left">
                      <Button type="button" size="sm" className="gap-1.5 whitespace-nowrap font-bold" onClick={() => openWorkspace(project.id)}>
                        فتح مساحة العمل
                        <ArrowLeft className="size-3.5" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}
    </main>
  );
};
