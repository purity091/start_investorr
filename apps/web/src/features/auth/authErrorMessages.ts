const FRIENDLY_AUTH_MESSAGES: Record<string, string> = {
  RATE_LIMITED: 'تم تجاوز عدد المحاولات المسموح. حاول لاحقاً.',
  INVALID_CREDENTIALS: 'البريد الإلكتروني أو كلمة المرور غير صحيحة.',
  'Invalid login credentials': 'البريد الإلكتروني أو كلمة المرور غير صحيحة.',
  EMAIL_NOT_CONFIRMED: 'يرجى تأكيد بريدك الإلكتروني أولاً ثم المحاولة مرة أخرى.',
  USER_ALREADY_REGISTERED: 'هذا البريد الإلكتروني مسجل مسبقاً. جرّب تسجيل الدخول.',
  EMAIL_EXISTS: 'هذا البريد الإلكتروني مسجل مسبقاً. جرّب تسجيل الدخول.',
  WEAK_PASSWORD: 'يجب أن تتكون كلمة المرور من 6 أحرف أو أرقام على الأقل.',
  VALIDATION_ERROR: 'تحقق من تعبئة جميع البيانات المطلوبة بشكل صحيح.',
  PASSWORD_RESET_FAILED: 'تعذر إرسال رابط استعادة كلمة المرور. حاول مرة أخرى.',
  AUTH_LOGIN_FAILED: 'تعذر تسجيل الدخول حالياً. حاول مرة أخرى.',
  AUTH_REGISTER_FAILED: 'تعذر إنشاء الحساب حالياً. حاول مرة أخرى.',
  AUTH_REQUEST_FAILED: 'تعذر إكمال الطلب حالياً. حاول مرة أخرى.',
};

export const getFriendlyAuthError = (error: unknown) => {
  const raw = error instanceof Error ? error.message : typeof error === 'string' ? error : '';
  const normalized = raw.trim();
  const code = normalized.split(':')[0];

  return (
    FRIENDLY_AUTH_MESSAGES[code] ??
    FRIENDLY_AUTH_MESSAGES[normalized] ??
    (normalized.includes('User already registered')
      ? FRIENDLY_AUTH_MESSAGES.USER_ALREADY_REGISTERED
      : normalized.includes('Password should be at least')
        ? FRIENDLY_AUTH_MESSAGES.WEAK_PASSWORD
        : normalized.includes('email not confirmed')
          ? FRIENDLY_AUTH_MESSAGES.EMAIL_NOT_CONFIRMED
          : 'حدث خطأ غير متوقع. حاول مرة أخرى.')
  );
};
