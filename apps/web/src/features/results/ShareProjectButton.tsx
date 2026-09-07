'use client';

import React, { useState } from 'react';
import { Check, Loader2, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { shareProject } from '@/lib/projectSharing';

export const ShareProjectButton: React.FC<{ projectId?: string | null; title: string }> = ({ projectId, title }) => {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleShare = async () => {
    if (!projectId) {
      setStatus('error');
      return;
    }

    setStatus('loading');
    try {
      await shareProject(projectId, title);
      setStatus('success');
      window.setTimeout(() => setStatus('idle'), 2200);
    } catch {
      setStatus('error');
    }
  };

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={() => void handleShare()}
      disabled={status === 'loading' || !projectId}
      className="gap-2 border-0 bg-muted/40 text-xs font-bold hover:bg-muted"
      aria-live="polite"
    >
      {status === 'loading' ? <Loader2 className="size-4 animate-spin" /> : status === 'success' ? <Check className="size-4 text-emerald-600" /> : <Share2 className="size-4 text-primary" />}
      <span>{status === 'success' ? 'تم نسخ رابط المشاركة' : status === 'error' ? 'تعذر إنشاء الرابط' : 'مشاركة الرابط'}</span>
    </Button>
  );
};
