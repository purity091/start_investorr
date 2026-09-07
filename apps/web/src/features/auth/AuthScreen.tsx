'use client';

import React from 'react';
import { AuthForm } from './AuthForm';

export const AuthScreen: React.FC = () => (
  <main className="flex min-h-screen items-center justify-center bg-background px-4 py-10" dir="rtl">
    <section className="w-full max-w-md rounded-3xl bg-card p-6 shadow-2xs sm:p-8">
      <AuthForm />
    </section>
  </main>
);
