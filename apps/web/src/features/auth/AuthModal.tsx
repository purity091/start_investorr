'use client';

import React from 'react';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { AuthForm, AuthMode } from './AuthForm';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: AuthMode;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, initialMode = 'login' }) => (
  <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
    <DialogContent dir="rtl" className="w-[94vw] max-w-[480px] rounded-3xl border-0 bg-card p-0 shadow-2xl">
      <DialogTitle className="sr-only">تسجيل الدخول أو إنشاء حساب</DialogTitle>
      <div className="p-6 sm:p-8">
        <AuthForm initialMode={initialMode} />
      </div>
    </DialogContent>
  </Dialog>
);
