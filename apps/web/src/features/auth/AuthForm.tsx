'use client';

import React, { useEffect, useState } from 'react';
import { AlertCircle, ArrowLeft, Eye, EyeOff, Loader2, Lock, Mail, User as UserIcon } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { cn } from '@/lib/utils';
import { supabase } from '@/lib/supabase';
import { DEFAULT_SUBSCRIPTION_PLAN_ID } from '@/lib/subscriptionPlans';
import { getFriendlyAuthError } from './authErrorMessages';

export type AuthMode = 'login' | 'register' | 'forgot_password';

interface AuthFormProps {
  initialMode?: AuthMode;
}

const getSafeRedirectPath = () => {
  if (typeof window === 'undefined') return '/home';
  const params = new URLSearchParams(window.location.search);
  const rawTarget = params.get('next') || params.get('redirect');
  if (!rawTarget || rawTarget === '/workspace') return '/home';
  const target = rawTarget.startsWith('/') ? rawTarget : `/${rawTarget}`;
  return target.startsWith('//') || target.includes('://') || target === '/workspace' ? '/home' : target;
};

const postAuthAction = async (url: string, body: Record<string, unknown>) => {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const payload = (await response.json().catch(() => null)) as { error?: string; message?: string } | null;
  if (!response.ok) {
    throw new Error(payload?.error || 'AUTH_REQUEST_FAILED');
  }
};

export const AuthForm: React.FC<AuthFormProps> = ({ initialMode = 'login' }) => {
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      setMode(initialMode);
      setError(null);
      setMessage(null);
    });
    return () => {
      cancelled = true;
    };
  }, [initialMode]);

  const switchMode = (nextMode: AuthMode) => {
    setMode(nextMode);
    setError(null);
    setMessage(null);
    setPassword('');
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsLoading(true);
    setError(null);
    setMessage(null);

    if (mode === 'register' && !name.trim()) {
      setError('يرجى إدخال الاسم الكامل.');
      setIsLoading(false);
      return;
    }

    if (mode !== 'forgot_password' && password.length < 6) {
      setError('يجب أن تتكون كلمة المرور من 6 أحرف أو أرقام على الأقل.');
      setIsLoading(false);
      return;
    }

    try {
      const limitResponse = await fetch('/api/auth/rate-limit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: mode, email }),
      });
      if (!limitResponse.ok) throw new Error('RATE_LIMITED');

      const normalizedEmail = email.trim().toLowerCase();

      if (mode === 'login') {
        const { error: authError } = await supabase.auth.signInWithPassword({ email: normalizedEmail, password });
        if (authError) throw authError;
        window.location.replace(getSafeRedirectPath());
        return;
      }

      if (mode === 'register') {
        await postAuthAction('/api/auth/register', {
          name: name.trim(),
          email: normalizedEmail,
          password,
          subscriptionPlan: DEFAULT_SUBSCRIPTION_PLAN_ID,
        });
        setMessage('تم إنشاء الحساب بنجاح. يمكنك الآن تسجيل الدخول.');
        setMode('login');
        setPassword('');
        return;
      }

      await postAuthAction('/api/auth/forgot-password', { email: normalizedEmail });
      setMessage('إذا كان البريد مسجلاً لدينا، فستصلك تعليمات استعادة كلمة المرور قريباً.');
    } catch (authError) {
      setError(getFriendlyAuthError(authError));
    } finally {
      setIsLoading(false);
    }
  };

  const isRegister = mode === 'register';
  const isForgot = mode === 'forgot_password';

  return (
    <div className="space-y-6" dir="rtl">
      <div className="space-y-2 text-center">
        <div className="mx-auto flex size-11 items-center justify-center rounded-2xl bg-primary text-lg font-black text-primary-foreground">L</div>
        <h2 className="text-xl font-black">{isRegister ? 'ابدأ باستخدام المنصة' : isForgot ? 'استعادة كلمة المرور' : 'مرحباً بعودتك'}</h2>
        <p className="text-xs leading-6 text-muted-foreground">
          {isRegister ? <>وصول كامل لكل المزايا بسعر ثابت <strong className="text-foreground">$99 دفعة واحدة</strong> دون باقات.</> : 'أدخل بياناتك للمتابعة إلى حسابك.'}
        </p>
      </div>

      {!isForgot && (
        <div className="flex rounded-2xl bg-muted/60 p-1">
          <button type="button" onClick={() => switchMode('login')} className={cn('flex-1 rounded-xl py-2 text-xs font-black', mode === 'login' && 'bg-background shadow-2xs')}>تسجيل الدخول</button>
          <button type="button" onClick={() => switchMode('register')} className={cn('flex-1 rounded-xl py-2 text-xs font-black', isRegister && 'bg-background shadow-2xs')}>إنشاء حساب</button>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {error && <div role="alert" className="flex items-start gap-2 rounded-2xl bg-destructive/10 p-3 text-xs font-bold text-destructive"><AlertCircle className="mt-0.5 size-4 shrink-0" /><span>{error}</span></div>}
        {message && <div role="status" className="flex items-start gap-2 rounded-2xl bg-emerald-500/10 p-3 text-xs font-bold text-emerald-700"><AlertCircle className="mt-0.5 size-4 shrink-0" /><span>{message}</span></div>}

        {isRegister && (
          <label className="relative block">
            <span className="sr-only">الاسم الكامل</span>
            <UserIcon className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input value={name} onChange={(event) => setName(event.target.value)} placeholder="الاسم الكامل" required className="h-12 border-0 bg-background pr-10 shadow-2xs" />
          </label>
        )}

        <label className="relative block">
          <span className="sr-only">البريد الإلكتروني</span>
          <Mail className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="name@example.com" required className="h-12 border-0 bg-background pr-10 text-left shadow-2xs" dir="ltr" />
        </label>

        {!isForgot && (
          <label className="relative block">
            <span className="sr-only">كلمة المرور</span>
            <Lock className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input type={showPassword ? 'text' : 'password'} value={password} onChange={(event) => setPassword(event.target.value)} placeholder="كلمة المرور" minLength={6} required className="h-12 border-0 bg-background pr-10 text-left shadow-2xs" dir="ltr" />
            <button type="button" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">{showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}</button>
          </label>
        )}

        {mode === 'login' && <button type="button" onClick={() => switchMode('forgot_password')} className="text-xs font-bold text-primary">نسيت كلمة المرور؟</button>}
        {isForgot && <button type="button" onClick={() => switchMode('login')} className="text-xs font-bold text-primary">العودة إلى تسجيل الدخول</button>}

        <Button type="submit" disabled={isLoading} className="h-12 w-full gap-2 border-0 font-black shadow-2xs">
          {isLoading ? <Loader2 className="size-4 animate-spin" /> : <>{isRegister ? 'إنشاء الحساب' : isForgot ? 'إرسال رابط الاستعادة' : 'تسجيل الدخول'}<ArrowLeft className="size-4" /></>}
        </Button>
      </form>
    </div>
  );
};
