"use client";

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Card, CardContent } from '@/components/ui/Card';
import { useAuthModal } from '@/features/auth/AuthModalContext';
import { useAuth } from '@/features/auth/AuthContext';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Compass,
  Layers,
  Rocket,
  Target,
  TrendingUp,
  Sparkles,
  Palette,
  DollarSign,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Users,
  ShieldCheck,
  BarChart3,
  PieChart,
  Activity,
  FileText,
  Briefcase,
  Share2,
  AlertTriangle,
  Zap,
  CheckSquare,
  Building2,
  Globe,
  XCircle,
  HelpCircle,
  Award,
  Lightbulb,
  Check,
  Sliders,
  Laptop
} from 'lucide-react';

// 1. Hero Sample Startup Simulator Data
const HERO_SIMULATOR_PROJECTS = [
  {
    id: 'saas',
    name: 'منصة B2B لإدارة المطاعم',
    sector: 'حلول سحابية • SaaS',
    readinessScore: 92,
    verdict: 'جاهز للاستثمار والتنفيذ',
    verdictColor: 'text-emerald-600 bg-emerald-500/10',
    tam: '1.4 مليار ر.س',
    breakeven: '7 أشهر',
    mrrEst: '48,000 $',
    keyRisk: 'منافسة الأسعار المحلية',
    actionPlan: 'بناء نموذج MVP واختبار أول 10 مطاعم',
  },
  {
    id: 'darkkitchen',
    name: 'شبكة مطابخ سحابية صحية',
    sector: 'الأغذية والمشروبات',
    readinessScore: 84,
    verdict: 'يتطلب تعديل نموذج التكلفة',
    verdictColor: 'text-amber-600 bg-amber-500/10',
    tam: '850 مليون ر.س',
    breakeven: '11 شهرًا',
    mrrEst: '32,000 $',
    keyRisk: 'ارتفاع رسوم تطبيقات التوصيل',
    actionPlan: 'إعادة تفاوض عقود التوريد قبل الإطلاق',
  },
  {
    id: 'perfume',
    name: 'علامة عطور فاخرة مخصصة',
    sector: 'تجارة إلكترونية وتجزئة',
    readinessScore: 89,
    verdict: 'فرصة واعدة عالية الهامش',
    verdictColor: 'text-blue-600 bg-blue-500/10',
    tam: '520 مليون ر.س',
    breakeven: '5 أشهر',
    mrrEst: '27,000 $',
    keyRisk: 'تكلفة استحواذ العميل (CAC)',
    actionPlan: 'إطلاق حملة تجريبية على المؤثرين',
  },
];

// 2. Feature 1: Opportunity Discovery Slider Visual Cards
const DISCOVERY_CARDS = [
  {
    title: 'رادار القطاعات الأعلى نمواً',
    category: 'شاشة اكتشاف القطاعات',
    icon: Globe,
    badge: '+100 قطاع عربي',
    desc: 'مؤشرات نمو حية وأبحاث سوق لقطاعات الذكاء الاصطناعي، التقنية المالية، المطاعم السحابية، والتجارة المتخصصة.',
    accentColor: 'text-blue-600 bg-blue-500/10',
    // Visual Mockup Elements
    mockupType: 'sector_chart',
    stats: [
      { label: 'الذكاء الاصطناعي', val: '38%', width: 'w-[90%]', color: 'bg-blue-600' },
      { label: 'التقنية المالية B2B', val: '29%', width: 'w-[75%]', color: 'bg-emerald-500' },
      { label: 'الأغذية والمطابخ', val: '22%', width: 'w-[60%]', color: 'bg-amber-500' },
    ]
  },
  {
    title: 'قاعدة المشكلات الميدانية',
    category: 'شاشة فجوات السوق',
    icon: Target,
    badge: 'ثغرات غير مغطاة',
    desc: 'مشكلات واقعية يعاني منها العملاء والشركات في السوق العربي تبحث عن حلول مبتكرة.',
    accentColor: 'text-purple-600 bg-purple-500/10',
    mockupType: 'problems_list',
    problems: [
      { title: 'بطء إغلاق صفقات المبيعات B2B', severity: 'حرجة 89%', tag: 'حلول سحابية' },
      { title: 'ارتفاع الهدر في المطابخ السحابية', severity: 'مرتفعة 78%', tag: 'تشغيل وأغذية' },
      { title: 'صعوبة تتبع تكلفة الإعلانات بالخليج', severity: 'متوسطة 65%', tag: 'تسويق رقمي' },
    ]
  },
  {
    title: 'اتجاهات سلوك المستهلك',
    category: 'شاشة القوة الشرائية',
    icon: TrendingUp,
    badge: 'توقع الطلب',
    desc: 'فهم اتجاهات الشراء، القوة الشرائية، والقنوات المفضلة للوصول للعميل المستهدف بأقل تكلفة.',
    accentColor: 'text-emerald-600 bg-emerald-500/10',
    mockupType: 'consumer_trends',
    metrics: [
      { label: 'متوسط سلة الشراء', val: '240 ر.س' },
      { label: 'نسبة الشراء بالتكرار', val: '64%' },
      { label: 'أفضل قناة وصول', val: 'تيك توك وسناب' }
    ]
  },
  {
    title: 'تفكيك الشركات الناشئة الناجحة',
    category: 'شاشة النماذج الملهمة',
    icon: Building2,
    badge: 'دراسة حالة',
    desc: 'تحليل استراتيجيات الشركات الصاعدة واكتشاف الفجوات التي تركتها للمنافسين الجدد.',
    accentColor: 'text-amber-600 bg-amber-500/10',
    mockupType: 'teardown',
    cases: [
      { name: 'نموذج سلة زد', highlight: 'التركيز على تجار الجملة' },
      { name: 'نموذج جاهز وحنجرستي', highlight: 'التغطية في المدن الثانوية' }
    ]
  },
];

// 3. Feature 2: Feasibility Study Slider Visual Cards
const FEASIBILITY_CARDS = [
  {
    title: 'دراسة السوق والمنافسين',
    icon: Compass,
    moduleNum: '01 - 04',
    badge: 'TAM & SOM',
    desc: 'قياس حجم السوق الكلي والمستهدف، مصفوفة التمايز التنافسي، ونقاط القوة والضعف.',
    mockup: {
      tam: '1.2 مليار ر.س',
      sam: '340 مليون ر.س',
      som: '45 مليون ر.س',
      competitors: ['منافس مباشر 1 (سعر أعلى)', 'منافس غير مباشر (خدمة أبطأ)']
    }
  },
  {
    title: 'الخطة التشغيلية والموارد',
    icon: Activity,
    moduleNum: '05 - 08',
    badge: 'OPEX & Assets',
    desc: 'دورة العمل اليومية، التراخيص الحكومية، الموارد البشرية، والتحتية التقنية المطلوبة.',
    mockup: {
      licensing: 'مكتملة (وزارة التجارة / بلدي)',
      team: '4 موظفين محوريين + تشغيل خارجي',
      opexMonthly: '18,500 $'
    }
  },
  {
    title: 'التحليل المالي ونقطة التعادل',
    icon: DollarSign,
    moduleNum: '09 - 11',
    badge: 'Breakeven',
    desc: 'حساب الإيرادات والتكاليف الاستثمارية، التدفقات النقدية، والشهر المحدد للربحية.',
    mockup: {
      breakevenMonth: 'الشهر الـ 7',
      netMargin: '42%',
      paybackPeriod: '14 شهراً'
    }
  },
  {
    title: 'مصفوفة المخاطر والافتراضات',
    icon: AlertTriangle,
    moduleNum: '12',
    badge: 'Risk Matrix',
    desc: 'رصد 8 مخاطر تشغيلية ومالية محتملة مع خطط التخفيف والافتراضات الميدانية الواجب اختبارها.',
    mockup: {
      risk1: 'ارتفاع تكلفة الإعلانات (تخفيف: تسويق بالمحتوى)',
      risk2: 'تأخر التراخيص (تخفيف: بدء مبكر مع مكاتب علاقات)'
    }
  },
];

// 4. Feature 3: Methodologies Slider Visual Cards
const METHODOLOGY_CARDS = [
  {
    title: 'نموذج العمل التجاري (BMC)',
    badge: 'الأكثر شعبية',
    desc: 'لوحة تفاعلية لهيكلة الأركان التسعة: شرائح العملاء، القيمة المضافة، القنوات، الإيرادات، والشركاء.',
    blocks: [
      { name: 'القيمة الفريدة', text: 'منصة تخطيط متكاملة بـ 99$ مرة واحدة' },
      { name: 'شرائح العملاء', text: 'رواد الأعمال والمستثمرون الجدد' },
      { name: 'مصادر الدخل', text: 'ترخيص الاستخدام الأحادي المكتمل' }
    ]
  },
  {
    title: 'منهجية MIT لـ 24 خطوة',
    badge: 'ريادة منضبطة',
    desc: 'مسار معهد ماساتشوستس العالمي للتأكد من ملاءمة المنتج للسوق واختراق الأسواق بنجاح.',
    blocks: [
      { name: 'الخطوة 01 - 08', text: 'شخصية العميل الشاطئية (Beachhead)' },
      { name: 'الخطوة 09 - 16', text: 'حساب القيمة الممتدة LTV:CAC' },
      { name: 'الخطوة 17 - 24', text: 'اختبار MVP والتوسع الميداني' }
    ]
  },
  {
    title: 'الشركة الناشئة المرنة (Lean)',
    badge: 'اختبار سريع',
    desc: 'التركيز على حلقة (ابنِ - قِس - تعلم) لبناء أول نسخة MVP واختبارها ميدانياً قبل التوسع.',
    blocks: [
      { name: 'بناء (Build)', text: 'إطلاق أسرع نسخة قابلة للتجربة' },
      { name: 'قياس (Measure)', text: 'تتبع معدل الارتداد والاحتفاظ' },
      { name: 'تعلم (Learn)', text: 'تعديل المسار Pivot أو الاستمرار' }
    ]
  },
];

// 5. Feature 5: 90-Day Execution Roadmap Visual Cards
const ROADMAP_CARDS = [
  {
    month: 'الشهر الأول (Month 1)',
    title: 'التحقق والمقابلات الميدانية',
    badge: 'مرحلة التحقق',
    tasks: [
      'إجراء 15 مقابلة تفاعلية مع عملاء مستهدفين',
      'تأكيد صياغة القيمة المضافة ونموذج التسعير',
      'تجهيز المتطلبات القانونية والتراخيص الأولية'
    ],
    progress: '100% مكتمل'
  },
  {
    month: 'الشهر الثاني (Month 2)',
    title: 'بناء النسخة الأولى (MVP) والإطلاق',
    badge: 'مرحلة الإطلاق',
    tasks: [
      'تطوير وتجهيز المنتج/الخدمة الأدنى (MVP)',
      'إطلاق حملة استقطاب أول 10 عملاء تجريبيين',
      'قياس مؤشرات CAC وتجربة العميل الأولى'
    ],
    progress: '75% قيد التنفيذ'
  },
  {
    month: 'الشهر الثالث (Month 3)',
    title: 'التحليل وقرار الاستمرار أو التعديل',
    badge: 'مرحلة القرار',
    tasks: [
      'مقارنة الإيرادات والتكاليف الفعلية بالتوقعات',
      'حساب نسبة احتفاظ العملاء (Retention Rate)',
      'اتخاذ قرار التوسع أو التعديل (Pivot / Persevere)'
    ],
    progress: 'جاهز للاعتماد'
  }
];

// FAQ Items
const FAQ_ITEMS = [
  {
    q: 'ماذا يعني "ادفع 99$ مرة واحدة"؟',
    a: 'يعني أنك تشتري الوصول الكامل لمنظومة خطة بجميع أدواتها ومحركاتها دفعة واحدة مدى الحياة، بدون أي اشتراكات شهريّة أو تكاليف خفية مستقبلاً.'
  },
  {
    q: 'كيف تساعدني خطة على اتخاذ قرار جاد وحاسم؟',
    a: 'خطة لا تعطيك مجرد كلام إنشائي، بل تطبق معادلات الجاهزية والتحليل المالي والسيناريوهات لتظهر لك أرقام التعادل، الهامش الربحي، ونسبة المخاطرة بوضوح لتتخذ قرارك بثقة.'
  },
  {
    q: 'هل أحتاج لخبرة في المالية أو إدارة الأعمال؟',
    a: 'إطلاقاً. صُممت خطة لتبسط المفاهيم المعقدة خطوة بخطوة، وتتولى الحسابات والتحليلات التلقائية بدلاً منك.'
  },
  {
    q: 'ماذا لو لم تكن لدي فكرة مشروع حتى الآن؟',
    a: 'يمكنك البدء فوراً من رادار اكتشاف الفرص وتصفح أكثر من 100 قطاع ومئات المشكلات الميدانية لتوليد فكرة ذات طلب سائد في السوق العربي.'
  },
  {
    q: 'هل يمكنني حفظ مشاريعي وتحديثها مستقبلاً؟',
    a: 'نعم، جميع بياناتك ومشاريعك تُحفظ بشكل سحابي آمن 100%، ويمكنك التعديل عليها ومشاركتها مع شركائك أو المستثمرين في أي وقت.'
  },
  {
    q: 'ما الفرق بين خطة وبين دراسات الجدوى التقليدية لدى المكاتب الاستشارية؟',
    a: 'المكاتب تكلفك آلاف الدولارات وتفرز تقارير PDF جامدة وغير قابلة للتعديل. بينما خطة مساحة تفاعلية حية تتغير أرقامها بتغير معطياتك وتحول دراستك إلى خطة عمل 90 يوماً.'
  },
];

export default function KhottaLandingPage() {
  const { openAuthModal } = useAuthModal();
  const { user } = useAuth();

  // Hero Simulator State
  const [heroProjIndex, setHeroProjIndex] = useState(0);
  const activeHeroProj = HERO_SIMULATOR_PROJECTS[heroProjIndex];

  // Feature Sliders Active Indexes
  const [discoveryIndex, setDiscoveryIndex] = useState(0);
  const [feasibilityIndex, setFeasibilityIndex] = useState(0);
  const [methodologyIndex, setMethodologyIndex] = useState(0);
  const [roadmapIndex, setRoadmapIndex] = useState(0);

  // Financial Calculator Interactive State
  const [calcSubscribers, setCalcSubscribers] = useState(300);
  const [calcPrice, setCalcPrice] = useState(50);
  const [calcCost, setCalcCost] = useState(4000);
  const [financialScenario, setFinancialScenario] = useState<'base' | 'optimistic' | 'conservative'>('base');

  // FAQ Accordion State
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Financial Computations
  const financialMetrics = useMemo(() => {
    let multiplier = 1.0;
    if (financialScenario === 'optimistic') multiplier = 1.35;
    if (financialScenario === 'conservative') multiplier = 0.7;

    const currentSubs = Math.round(calcSubscribers * multiplier);
    const mrr = currentSubs * calcPrice;
    const arr = mrr * 12;
    const opex = calcCost;
    const netProfitMonth = mrr - opex;
    const breakEvenSubs = calcPrice > 0 ? Math.ceil(opex / calcPrice) : 0;

    return {
      currentSubs,
      mrr,
      arr,
      netProfitMonth,
      breakEvenSubs,
    };
  }, [calcSubscribers, calcPrice, calcCost, financialScenario]);

  const handleCta = (mode: 'login' | 'register' = 'register', route: string = '/customer-dashboard') => {
    if (user) {
      window.location.href = route;
    } else {
      openAuthModal(mode);
    }
  };

  return (
    <div dir="rtl" className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/20">

      {/* Header / Top Navigation Bar */}
      <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur-md border-0 shadow-2xs">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
          
          {/* Logo */}
          <Link href="/khotta" className="flex items-center gap-2.5 group">
            <div className="flex items-center justify-center size-9 rounded-xl bg-primary text-primary-foreground font-black text-lg shadow-2xs group-hover:scale-105 transition-transform">
              خ
            </div>
            <span className="text-xl font-black tracking-tight text-foreground">
              خطة<span className="text-primary">.</span>
            </span>
          </Link>

          {/* Nav Items */}
          <nav className="hidden lg:flex items-center gap-5 text-xs font-extrabold text-muted-foreground">
            <a href="#hero" className="hover:text-foreground transition-colors text-foreground">الرئيسية</a>
            <a href="#discovery" className="hover:text-foreground transition-colors">اكتشاف الفرص</a>
            <a href="#feasibility" className="hover:text-foreground transition-colors">دراسة الجدوى</a>
            <a href="#bmc" className="hover:text-foreground transition-colors">نموذج العمل</a>
            <a href="#financials" className="hover:text-foreground transition-colors">التحليل المالي</a>
            <a href="#roadmap" className="hover:text-foreground transition-colors">خطة 90 يوماً</a>
                  <a href="#pricing" className="hover:text-primary transition-colors text-primary font-black">العرض الموحد (99$)</a>
          </nav>

          {/* Action CTAs */}
          <div className="flex items-center gap-2.5">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleCta('login')}
              className="text-xs font-bold text-foreground cursor-pointer"
            >
              تسجيل الدخول
            </Button>
            <Button
              size="sm"
              onClick={() => handleCta('register')}
              className="text-xs font-black gap-1.5 px-4 h-9 shadow-2xs bg-primary text-primary-foreground cursor-pointer"
            >
              <span>احصل على المنظومة بـ 99$</span>
              <ArrowLeft className="size-3.5" />
            </Button>
          </div>
        </div>
      </header>

      <main className="flex flex-col gap-28 pb-24">

        {/* 1. HERO SECTION: 2-Column Split */}
        <section id="hero" className="relative pt-12 pb-12 lg:pt-16 lg:pb-20 overflow-hidden">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              
              {/* Right Column: Copy & Narrative */}
              <div className="space-y-6 text-right">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-black shadow-2xs">
                  <Sparkles className="size-4" />
                  <span>المنظومة العربية الأولى لاتخاذ قرار بناء المشاريع</span>
                </div>

                <h1 className="text-3xl sm:text-5xl font-black text-foreground tracking-tight leading-[1.25]">
                  من فكرة غير حاسمة إلى <span className="text-primary">قرار استثماري واضح</span> وخطة عمل منفذة.
                </h1>

                <p className="text-sm sm:text-base text-muted-foreground font-medium leading-relaxed">
                  وفر آلاف الدولارات وشهور الضياع. تجمع «خطة» دراسة الجدوى، أبحاث السوق، التحليل المالي، ونموذج العمل في مساحة واحدة تمنحك <strong className="text-foreground font-black">القدرة على القرار بثقة.</strong>
                </p>

                <div className="space-y-3 pt-2">
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <Button
                      onClick={() => handleCta('register')}
                      size="lg"
                      className="font-black text-sm px-8 h-12 gap-2 shadow-2xs bg-primary text-primary-foreground cursor-pointer hover:opacity-95"
                    >
                      <span>ابدأ ببناء مشروعك مقابل 99 دولارًا</span>
                      <ArrowLeft className="size-4" />
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground font-bold">
                    ✓ ادفع مرة واحدة فقط (99$) • وصول كامل مدى الحياة • بدون أي اشتراكات شهريّة
                  </p>
                </div>

                <div className="pt-2 grid grid-cols-3 gap-3 border-t border-border/40 text-right">
                  <div>
                    <span className="text-lg font-black text-primary font-mono block">100+</span>
                    <span className="text-[11px] text-muted-foreground font-bold">قطاع عربي ورقمي</span>
                  </div>
                  <div>
                    <span className="text-lg font-black text-foreground font-mono block">22</span>
                    <span className="text-[11px] text-muted-foreground font-bold">دولة عربية مغطاة</span>
                  </div>
                  <div>
                    <span className="text-lg font-black text-emerald-600 font-mono block">100%</span>
                    <span className="text-[11px] text-muted-foreground font-bold">وضوح لقرار الاستثمار</span>
                  </div>
                </div>
              </div>

              {/* Left Column: Visual Web App Frame Mockup */}
              <div className="text-right">
                <Card className="p-0 bg-card border-0 shadow-2xs rounded-3xl overflow-hidden ring-1 ring-primary/20">
                  
                  {/* Web App Window Controls Header */}
                  <div className="px-4 py-3 bg-muted/60 flex items-center justify-between border-b border-border/40">
                    <div className="flex items-center gap-1.5">
                      <span className="size-2.5 rounded-full bg-rose-500/80" />
                      <span className="size-2.5 rounded-full bg-amber-500/80" />
                      <span className="size-2.5 rounded-full bg-emerald-500/80" />
                    </div>
                    <span className="text-[11px] font-black text-muted-foreground font-mono">khotta.app/decision-engine</span>
                    <Badge variant="secondary" className="bg-primary/10 text-primary font-black text-[10px] border-0">
                      محاكي حسي
                    </Badge>
                  </div>

                  <div className="p-5 space-y-4">
                    {/* Startup Selector Tabs */}
                    <div className="grid grid-cols-3 gap-1.5">
                      {HERO_SIMULATOR_PROJECTS.map((proj, idx) => (
                        <button
                          key={proj.id}
                          onClick={() => setHeroProjIndex(idx)}
                          className={`p-2 rounded-xl text-right text-[11px] font-bold transition-all cursor-pointer border-0 ${
                            heroProjIndex === idx
                              ? 'bg-primary text-primary-foreground font-black shadow-2xs'
                              : 'bg-muted/50 text-foreground hover:bg-muted'
                          }`}
                        >
                          <span className="block truncate">{proj.name}</span>
                        </button>
                      ))}
                    </div>

                    {/* App Window Dashboard Visual Content */}
                    <div className="p-4 rounded-2xl bg-muted/40 space-y-3.5 border-0">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground font-bold">مؤشر جاهزية القرار:</span>
                        <div className="flex items-center gap-2">
                          <span className="text-2xl font-black text-primary font-mono">{activeHeroProj.readinessScore}%</span>
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black ${activeHeroProj.verdictColor}`}>
                            {activeHeroProj.verdict}
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-right">
                        <div className="p-2.5 rounded-xl bg-card shadow-2xs space-y-0.5">
                          <span className="text-[10px] text-muted-foreground font-bold block">حجم الفرصة (TAM)</span>
                          <span className="text-xs font-black text-foreground font-mono">{activeHeroProj.tam}</span>
                        </div>
                        <div className="p-2.5 rounded-xl bg-card shadow-2xs space-y-0.5">
                          <span className="text-[10px] text-muted-foreground font-bold block">نقطة التعادل</span>
                          <span className="text-xs font-black text-emerald-600 font-mono">{activeHeroProj.breakeven}</span>
                        </div>
                      </div>

                      <div className="p-2.5 rounded-xl bg-card shadow-2xs space-y-1 text-xs font-bold">
                        <div className="flex justify-between text-muted-foreground">
                          <span>المخاطرة الأساسية:</span>
                          <span className="text-rose-600 font-black">{activeHeroProj.keyRisk}</span>
                        </div>
                        <div className="text-foreground">
                          <span className="text-primary font-black">الخطوة الأولى: </span>
                          <span>{activeHeroProj.actionPlan}</span>
                        </div>
                      </div>
                    </div>

                    <Button
                      onClick={() => handleCta('register')}
                      size="sm"
                      className="w-full font-black text-xs h-10 shadow-2xs bg-primary text-primary-foreground cursor-pointer"
                    >
                      <span>افحص مشروعك الفعلي الآن بـ 99$</span>
                      <ArrowLeft className="size-3.5" />
                    </Button>
                  </div>
                </Card>
              </div>

            </div>
          </div>
        </section>

        {/* 2. FEATURE 1: Opportunity Discovery (2-Column: Explanation Right, Visual Screenshot Slider Left) */}
        <section id="discovery" className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            
            {/* Right Column: Explanation */}
            <div className="space-y-5 text-right">
              <Badge className="bg-blue-500/10 text-blue-600 font-extrabold text-xs px-3 py-1 border-0">
                01 • اكتشاف الفرص والقطاعات
              </Badge>
              <h2 className="text-2xl sm:text-4xl font-black text-foreground tracking-tight leading-snug">
                لا تبدأ من صفحة فارغة. <span className="text-blue-600">ابدأ من فرصة حقيقية في السوق.</span>
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground font-medium leading-relaxed">
                تصفح أبحاث أكثر من 100 قطاع عربي واكتشف المشكلات الميدانية التي يبحث العملاء عن حلول لها، لتضمن بناء مشروع ذي طلب مؤكد قبل التأسيس.
              </p>

              <div className="space-y-2.5 pt-2 text-xs font-bold text-foreground">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="size-4 text-blue-600 shrink-0" />
                  <span>تحديث دوري لمؤشرات النمو والقطاعات الصاعدة.</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="size-4 text-blue-600 shrink-0" />
                  <span>قاعدة بيانات للمشكلات الميدانية غير المغطاة.</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="size-4 text-blue-600 shrink-0" />
                  <span>تحليل سلوك القوة الشرائية في الأسواق العربية.</span>
                </div>
              </div>

              <div className="pt-3">
                <Button
                  onClick={() => handleCta('register')}
                  className="font-black text-xs h-10 px-6 gap-2 shadow-2xs bg-primary text-primary-foreground cursor-pointer"
                >
                  <span>استكشف الفرص بـ 99$</span>
                  <ArrowLeft className="size-3.5" />
                </Button>
              </div>
            </div>

            {/* Left Column: Visual Mockup App Frame with Swipable Slider Controls */}
            <div className="text-right space-y-3">
              <Card className="p-0 bg-card border-0 shadow-2xs rounded-3xl overflow-hidden ring-1 ring-blue-500/30">
                
                {/* Visual Window Top Bar */}
                <div className="px-4 py-3 bg-muted/60 flex items-center justify-between border-b border-border/40">
                  <div className="flex items-center gap-2">
                    {React.createElement(DISCOVERY_CARDS[discoveryIndex].icon, { className: 'size-4 text-blue-600' })}
                    <span className="text-xs font-black text-foreground">{DISCOVERY_CARDS[discoveryIndex].category}</span>
                  </div>
                  <Badge variant="secondary" className={`font-black text-[10px] border-0 ${DISCOVERY_CARDS[discoveryIndex].accentColor}`}>
                    {DISCOVERY_CARDS[discoveryIndex].badge}
                  </Badge>
                </div>

                {/* Screenshot Visual Body */}
                <div className="p-6 space-y-4 min-h-[260px] flex flex-col justify-between">
                  <div className="space-y-2">
                    <h3 className="text-lg font-black text-foreground">{DISCOVERY_CARDS[discoveryIndex].title}</h3>
                    <p className="text-xs text-muted-foreground font-medium leading-relaxed">
                      {DISCOVERY_CARDS[discoveryIndex].desc}
                    </p>
                  </div>

                  {/* Render Visual Elements based on Card */}
                  {DISCOVERY_CARDS[discoveryIndex].mockupType === 'sector_chart' && (
                    <div className="space-y-2 p-3 rounded-2xl bg-muted/40 border-0">
                      <span className="text-[10px] font-black text-muted-foreground block">معدلات النمو التقديرية بالقطاع:</span>
                      {DISCOVERY_CARDS[discoveryIndex].stats?.map((st, idx) => (
                        <div key={idx} className="space-y-1">
                          <div className="flex justify-between text-[11px] font-extrabold text-foreground">
                            <span>{st.label}</span>
                            <span className="font-mono">{st.val}</span>
                          </div>
                          <div className="w-full bg-muted h-2 rounded-full overflow-hidden">
                            <div className={`${st.color} h-full ${st.width} rounded-full`} />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {DISCOVERY_CARDS[discoveryIndex].mockupType === 'problems_list' && (
                    <div className="space-y-2 p-3 rounded-2xl bg-muted/40 border-0">
                      <span className="text-[10px] font-black text-muted-foreground block">عينة المشكلات المكتشفة:</span>
                      {DISCOVERY_CARDS[discoveryIndex].problems?.map((prob, idx) => (
                        <div key={idx} className="p-2 rounded-xl bg-card shadow-2xs flex items-center justify-between text-xs font-bold">
                          <span className="text-foreground truncate">{prob.title}</span>
                          <Badge variant="secondary" className="bg-rose-500/10 text-rose-600 text-[10px] border-0 shrink-0 mr-2">
                            {prob.severity}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  )}

                  {DISCOVERY_CARDS[discoveryIndex].mockupType === 'consumer_trends' && (
                    <div className="grid grid-cols-3 gap-2 text-center text-xs">
                      {DISCOVERY_CARDS[discoveryIndex].metrics?.map((m, idx) => (
                        <div key={idx} className="p-3 rounded-2xl bg-emerald-500/5 space-y-1">
                          <span className="text-[10px] text-muted-foreground font-bold block">{m.label}</span>
                          <span className="text-xs font-black text-emerald-600 block">{m.val}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {DISCOVERY_CARDS[discoveryIndex].mockupType === 'teardown' && (
                    <div className="space-y-2 p-3 rounded-2xl bg-muted/40">
                      {DISCOVERY_CARDS[discoveryIndex].cases?.map((c, idx) => (
                        <div key={idx} className="p-2.5 rounded-xl bg-card shadow-2xs space-y-0.5 text-xs font-bold">
                          <span className="text-primary font-black block">{c.name}</span>
                          <span className="text-muted-foreground text-[11px] block">✓ {c.highlight}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Swipable Navigation Arrows Bar (Right & Left) */}
                <div className="px-5 py-3 bg-muted/40 flex items-center justify-between border-t border-border/40">
                  <span className="text-xs font-black text-muted-foreground">
                    الشاشة {discoveryIndex + 1} من {DISCOVERY_CARDS.length}
                  </span>

                  <div className="flex items-center gap-2">
                    {/* RTL: ChevronRight goes backward/right, ChevronLeft goes forward/left */}
                    <button
                      onClick={() => setDiscoveryIndex((prev) => (prev > 0 ? prev - 1 : DISCOVERY_CARDS.length - 1))}
                      className="size-9 rounded-xl bg-card hover:bg-muted flex items-center justify-center text-foreground cursor-pointer shadow-2xs transition-all active:scale-95"
                      title="الشاشة السابقة (يمين)"
                    >
                      <ChevronRight className="size-5 text-primary" />
                    </button>
                    <button
                      onClick={() => setDiscoveryIndex((prev) => (prev < DISCOVERY_CARDS.length - 1 ? prev + 1 : 0))}
                      className="size-9 rounded-xl bg-card hover:bg-muted flex items-center justify-center text-foreground cursor-pointer shadow-2xs transition-all active:scale-95"
                      title="الشاشة التالية (يسار)"
                    >
                      <ChevronLeft className="size-5 text-primary" />
                    </button>
                  </div>
                </div>

              </Card>
            </div>

          </div>
        </section>

        {/* 3. FEATURE 2: Feasibility Study (2-Column: Screenshot Slider Left, Explanation Right) */}
        <section id="feasibility" className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            
            {/* Left Column: Visual Feasibility Mockup Frame */}
            <div className="order-2 lg:order-1 text-right space-y-3">
              <Card className="p-0 bg-card border-0 shadow-2xs rounded-3xl overflow-hidden ring-1 ring-emerald-500/30">
                
                {/* Visual Header */}
                <div className="px-4 py-3 bg-muted/60 flex items-center justify-between border-b border-border/40">
                  <div className="flex items-center gap-2">
                    <FileText className="size-4 text-emerald-600" />
                    <span className="text-xs font-black text-emerald-600 font-mono">
                      دراسة الجدوى • المحاور {FEASIBILITY_CARDS[feasibilityIndex].moduleNum}
                    </span>
                  </div>
                  <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-600 font-black text-[10px] border-0">
                    {FEASIBILITY_CARDS[feasibilityIndex].badge}
                  </Badge>
                </div>

                {/* Screenshot Visual Body */}
                <div className="p-6 space-y-4 min-h-[260px] flex flex-col justify-between">
                  <div className="space-y-2">
                    <h3 className="text-lg font-black text-foreground">{FEASIBILITY_CARDS[feasibilityIndex].title}</h3>
                    <p className="text-xs text-muted-foreground font-medium leading-relaxed">
                      {FEASIBILITY_CARDS[feasibilityIndex].desc}
                    </p>
                  </div>

                  {/* Dynamic Visual Content */}
                  <div className="p-4 rounded-2xl bg-emerald-500/5 space-y-2.5 text-xs font-bold border-0">
                    {feasibilityIndex === 0 && (
                      <>
                        <div className="flex justify-between border-b border-emerald-500/10 pb-1.5">
                          <span className="text-muted-foreground">حجم السوق الكلي (TAM):</span>
                          <span className="font-black text-foreground font-mono">{FEASIBILITY_CARDS[0].mockup.tam}</span>
                        </div>
                        <div className="flex justify-between border-b border-emerald-500/10 pb-1.5">
                          <span className="text-muted-foreground">السوق المتاح (SAM):</span>
                          <span className="font-black text-foreground font-mono">{FEASIBILITY_CARDS[0].mockup.sam}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">حجم حصتك المستهدفة (SOM):</span>
                          <span className="font-black text-emerald-600 font-mono">{FEASIBILITY_CARDS[0].mockup.som}</span>
                        </div>
                      </>
                    )}

                    {feasibilityIndex === 1 && (
                      <>
                        <div className="flex justify-between border-b border-emerald-500/10 pb-1.5">
                          <span className="text-muted-foreground">التراخيص الحكومية:</span>
                          <span className="font-black text-emerald-600">{FEASIBILITY_CARDS[1].mockup.licensing}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">المصروفات التشغيلية (OPEX):</span>
                          <span className="font-black text-foreground font-mono">{FEASIBILITY_CARDS[1].mockup.opexMonthly}</span>
                        </div>
                      </>
                    )}

                    {feasibilityIndex === 2 && (
                      <>
                        <div className="flex justify-between border-b border-emerald-500/10 pb-1.5">
                          <span className="text-muted-foreground">شهر تحقيق نقطة التعادل:</span>
                          <span className="font-black text-emerald-600 font-mono">{FEASIBILITY_CARDS[2].mockup.breakevenMonth}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">هامش الربح الصافي:</span>
                          <span className="font-black text-primary font-mono">{FEASIBILITY_CARDS[2].mockup.netMargin}</span>
                        </div>
                      </>
                    )}

                    {feasibilityIndex === 3 && (
                      <>
                        <div className="text-rose-600 font-extrabold border-b border-emerald-500/10 pb-1.5">
                          🚨 {FEASIBILITY_CARDS[3].mockup.risk1}
                        </div>
                        <div className="text-amber-600 font-extrabold">
                          ⚠️ {FEASIBILITY_CARDS[3].mockup.risk2}
                        </div>
                      </>
                    )}
                  </div>
                </div>

                {/* Swipable Controls Bar */}
                <div className="px-5 py-3 bg-muted/40 flex items-center justify-between border-t border-border/40">
                  <span className="text-xs font-black text-muted-foreground">
                    المحور {feasibilityIndex + 1} من {FEASIBILITY_CARDS.length}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setFeasibilityIndex((prev) => (prev > 0 ? prev - 1 : FEASIBILITY_CARDS.length - 1))}
                      className="size-9 rounded-xl bg-card hover:bg-muted flex items-center justify-center text-foreground cursor-pointer shadow-2xs transition-all active:scale-95"
                      title="المحور السابق (يمين)"
                    >
                      <ChevronRight className="size-5 text-emerald-600" />
                    </button>
                    <button
                      onClick={() => setFeasibilityIndex((prev) => (prev < FEASIBILITY_CARDS.length - 1 ? prev + 1 : 0))}
                      className="size-9 rounded-xl bg-card hover:bg-muted flex items-center justify-center text-foreground cursor-pointer shadow-2xs transition-all active:scale-95"
                      title="المحور التالي (يسار)"
                    >
                      <ChevronLeft className="size-5 text-emerald-600" />
                    </button>
                  </div>
                </div>

              </Card>
            </div>

            {/* Right Column: Explanation */}
            <div className="order-1 lg:order-2 space-y-5 text-right">
              <Badge className="bg-emerald-500/10 text-emerald-600 font-extrabold text-xs px-3 py-1 border-0">
                02 • منظومة دراسة الجدوى
              </Badge>
              <h2 className="text-2xl sm:text-4xl font-black text-foreground tracking-tight leading-snug">
                ابنِ دراسة جدوى حية تفهمها، <span className="text-emerald-600">وليست مجرد تقرير تقرؤه.</span>
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground font-medium leading-relaxed">
                تغطي خطة الـ 12 محركاً تحليلياً الأساسية (السوق، العملاء، التكاليف، التشغيل، والمخاطر) في مستند تفاعلي حي يمكنك تعديل فرضياته بلمسة واحدة.
              </p>

              <div className="grid grid-cols-2 gap-2 text-xs font-extrabold text-foreground pt-1">
                <div className="p-2.5 rounded-xl bg-muted/40">✓ تحليل TAM, SAM, SOM</div>
                <div className="p-2.5 rounded-xl bg-muted/40">✓ المصروفات OPEX / CAPEX</div>
                <div className="p-2.5 rounded-xl bg-muted/40">✓ التراخيص والتشغيل</div>
                <div className="p-2.5 rounded-xl bg-muted/40">✓ رصد 8 مخاطر محتملة</div>
              </div>

              <div className="pt-2">
                <Button
                  onClick={() => handleCta('register')}
                  className="font-black text-xs h-10 px-6 gap-2 shadow-2xs bg-primary text-primary-foreground cursor-pointer"
                >
                  <span>ابنِ دراسة الجدوى بـ 99$</span>
                  <ArrowLeft className="size-3.5" />
                </Button>
              </div>
            </div>

          </div>
        </section>

        {/* 4. FEATURE 3: Business Model Canvas (2-Column: Right Explanation, Left Visual Screenshot Slider) */}
        <section id="bmc" className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            
            {/* Right Column: Explanation */}
            <div className="space-y-5 text-right">
              <Badge className="bg-purple-500/10 text-purple-600 font-extrabold text-xs px-3 py-1 border-0">
                03 • نماذج العمل التجارية
              </Badge>
              <h2 className="text-2xl sm:text-4xl font-black text-foreground tracking-tight leading-snug">
                هيكلة الأركان التسعة لمشروعك <span className="text-purple-600">وفق أعرق المناهج العالمية.</span>
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground font-medium leading-relaxed">
                تنقل بسلاسة بين نموذج العمل التجاري (BMC)، منهجية MIT لـ 24 خطوة، والشركة الناشئة المرنة (Lean Startup) دون الحاجة لإعادة كتابة بياناتك.
              </p>

              <div className="space-y-2 pt-1 text-xs font-bold text-foreground">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 text-purple-600 shrink-0" />
                  <span>توليد صياغة القيمة المضافة وعرض العميل الفريد.</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 text-purple-600 shrink-0" />
                  <span>ربط الشركاء والأنشطة بقنوات الإيرادات تلقائياً.</span>
                </div>
              </div>

              <div className="pt-2">
                <Button
                  onClick={() => handleCta('register')}
                  className="font-black text-xs h-10 px-6 gap-2 shadow-2xs bg-primary text-primary-foreground cursor-pointer"
                >
                  <span>صمم نموذج العمل بـ 99$</span>
                  <ArrowLeft className="size-3.5" />
                </Button>
              </div>
            </div>

            {/* Left Column: Visual BMC Frame */}
            <div className="text-right space-y-3">
              <Card className="p-0 bg-card border-0 shadow-2xs rounded-3xl overflow-hidden ring-1 ring-purple-500/30">
                
                <div className="px-4 py-3 bg-muted/60 flex items-center justify-between border-b border-border/40">
                  <div className="flex items-center gap-2">
                    <Layers className="size-4 text-purple-600" />
                    <span className="text-xs font-black text-foreground">{METHODOLOGY_CARDS[methodologyIndex].title}</span>
                  </div>
                  <Badge variant="secondary" className="bg-purple-500/10 text-purple-600 font-black text-[10px] border-0">
                    {METHODOLOGY_CARDS[methodologyIndex].badge}
                  </Badge>
                </div>

                <div className="p-6 space-y-4 min-h-[260px] flex flex-col justify-between">
                  <p className="text-xs text-muted-foreground font-medium leading-relaxed">
                    {METHODOLOGY_CARDS[methodologyIndex].desc}
                  </p>

                  <div className="space-y-2 p-3.5 rounded-2xl bg-purple-500/5 border-0">
                    <span className="text-[10px] font-black text-purple-600 block">شاشة التنسيق والتصميم:</span>
                    {METHODOLOGY_CARDS[methodologyIndex].blocks.map((blk, idx) => (
                      <div key={idx} className="p-2.5 rounded-xl bg-card shadow-2xs space-y-0.5 text-xs font-bold">
                        <span className="text-foreground font-black block">{blk.name}</span>
                        <span className="text-muted-foreground text-[11px] block">✓ {blk.text}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Swipable Controls Bar */}
                <div className="px-5 py-3 bg-muted/40 flex items-center justify-between border-t border-border/40">
                  <span className="text-xs font-black text-muted-foreground">
                    النموذج {methodologyIndex + 1} من {METHODOLOGY_CARDS.length}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setMethodologyIndex((prev) => (prev > 0 ? prev - 1 : METHODOLOGY_CARDS.length - 1))}
                      className="size-9 rounded-xl bg-card hover:bg-muted flex items-center justify-center text-foreground cursor-pointer shadow-2xs transition-all active:scale-95"
                      title="النموذج السابق (يمين)"
                    >
                      <ChevronRight className="size-5 text-purple-600" />
                    </button>
                    <button
                      onClick={() => setMethodologyIndex((prev) => (prev < METHODOLOGY_CARDS.length - 1 ? prev + 1 : 0))}
                      className="size-9 rounded-xl bg-card hover:bg-muted flex items-center justify-center text-foreground cursor-pointer shadow-2xs transition-all active:scale-95"
                      title="النموذج التالي (يسار)"
                    >
                      <ChevronLeft className="size-5 text-purple-600" />
                    </button>
                  </div>
                </div>

              </Card>
            </div>

          </div>
        </section>

        {/* 5. FEATURE 4: Financial Analysis & Scenarios (2-Column: Left Interactive Frame, Right Explanation) */}
        <section id="financials" className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            
            {/* Left Column: Interactive Calculator Frame */}
            <div className="order-2 lg:order-1 text-right space-y-4">
              <Card className="p-6 bg-card border-0 shadow-2xs rounded-3xl space-y-5 ring-1 ring-emerald-500/30">
                <div className="flex items-center justify-between border-b border-border/40 pb-3">
                  <div>
                    <h3 className="text-xs font-black text-foreground">حاسبة واختبار اقتصاديات المشروع</h3>
                    <p className="text-[11px] text-muted-foreground font-medium">عدل الأرقام واختبر السيناريوهات الثلاثة</p>
                  </div>
                  <div className="flex items-center p-1 rounded-xl bg-muted/60 text-[10px] font-black gap-1">
                    <button
                      onClick={() => setFinancialScenario('conservative')}
                      className={`px-2 py-1 rounded-lg transition-all cursor-pointer ${
                        financialScenario === 'conservative' ? 'bg-amber-500 text-white font-black' : 'text-muted-foreground'
                      }`}
                    >
                      متحفظ
                    </button>
                    <button
                      onClick={() => setFinancialScenario('base')}
                      className={`px-2 py-1 rounded-lg transition-all cursor-pointer ${
                        financialScenario === 'base' ? 'bg-primary text-primary-foreground font-black' : 'text-muted-foreground'
                      }`}
                    >
                      الأساسي
                    </button>
                    <button
                      onClick={() => setFinancialScenario('optimistic')}
                      className={`px-2 py-1 rounded-lg transition-all cursor-pointer ${
                        financialScenario === 'optimistic' ? 'bg-emerald-600 text-white font-black' : 'text-muted-foreground'
                      }`}
                    >
                      متفائل
                    </button>
                  </div>
                </div>

                <div className="space-y-3 text-xs font-bold">
                  <div className="space-y-1">
                    <div className="flex justify-between">
                      <span className="text-foreground">عدد العملاء:</span>
                      <span className="text-primary font-black font-mono">{financialMetrics.currentSubs} عميل</span>
                    </div>
                    <input
                      type="range"
                      min="20"
                      max="1000"
                      step="10"
                      value={calcSubscribers}
                      onChange={(e) => setCalcSubscribers(Number(e.target.value))}
                      className="w-full accent-primary h-1.5 bg-muted rounded-lg cursor-pointer"
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between">
                      <span className="text-foreground">متوسط الاشتراك:</span>
                      <span className="text-primary font-black font-mono">{calcPrice} $ / شهر</span>
                    </div>
                    <input
                      type="range"
                      min="10"
                      max="300"
                      step="5"
                      value={calcPrice}
                      onChange={(e) => setCalcPrice(Number(e.target.value))}
                      className="w-full accent-primary h-1.5 bg-muted rounded-lg cursor-pointer"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-center text-xs">
                  <div className="p-3 rounded-xl bg-primary/5 space-y-0.5">
                    <span className="text-[10px] text-muted-foreground font-bold block">الإيراد الشهري</span>
                    <span className="text-sm font-black text-primary font-mono block">
                      {financialMetrics.mrr.toLocaleString('en-US')} $
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-emerald-500/5 space-y-0.5">
                    <span className="text-[10px] text-muted-foreground font-bold block">عملاء التعادل</span>
                    <span className="text-sm font-black text-emerald-600 font-mono block">
                      {financialMetrics.breakEvenSubs} عميل
                    </span>
                  </div>
                </div>
              </Card>
            </div>

            {/* Right Column: Explanation */}
            <div className="order-1 lg:order-2 space-y-5 text-right">
              <Badge className="bg-emerald-500/10 text-emerald-600 font-extrabold text-xs px-3 py-1 border-0">
                04 • التحليل المالي والسيناريوهات
              </Badge>
              <h2 className="text-2xl sm:text-4xl font-black text-foreground tracking-tight leading-snug">
                افهم اقتصاديات مشروعك <span className="text-emerald-600">قبل مخاطرة رأس المال.</span>
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground font-medium leading-relaxed">
                احسب تكلفة استحواذ العميل (CAC)، القيمة الممتدة (LTV)، هامش الربح التشغيلي، ونقطة التعادل مع اختبار السيناريو المتحفظ فوراً.
              </p>

              <div className="space-y-2 pt-1 text-xs font-bold text-foreground">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 text-emerald-500 shrink-0" />
                  <span>توقع التدفقات النقدية السنوية والشهرية.</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 text-emerald-500 shrink-0" />
                  <span>تحديد دقيق لاحتياج التمويل ورأس المال العامل.</span>
                </div>
              </div>

              <div className="pt-2">
                <Button
                  onClick={() => handleCta('register')}
                  className="font-black text-xs h-10 px-6 gap-2 shadow-2xs bg-primary text-primary-foreground cursor-pointer"
                >
                  <span>اختبر المالية بـ 99$</span>
                  <ArrowLeft className="size-3.5" />
                </Button>
              </div>
            </div>

          </div>
        </section>

        {/* 6. FEATURE 5: 90-Day Execution Roadmap (2-Column: Right Explanation, Left Visual Swipable Slider) */}
        <section id="roadmap" className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            
            {/* Right Column: Explanation */}
            <div className="space-y-5 text-right">
              <Badge className="bg-rose-500/10 text-rose-600 font-extrabold text-xs px-3 py-1 border-0">
                05 • خريطة التنفيذ الميداني
              </Badge>
              <h2 className="text-2xl sm:text-4xl font-black text-foreground tracking-tight leading-snug">
                لا تترك خطتك داخل ملف. <span className="text-rose-600">حوّلها إلى عمل ميداني لأول 90 يومًا.</span>
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground font-medium leading-relaxed">
                تُترجم خطة نتائج الدراسة والتحليل المالي تلقائياً إلى مهام وأهداف مجدولة زمنياً لأول 3 أشهر لقياس النتائج وإطلاق أول نسخة.
              </p>

              <div className="space-y-2 pt-1 text-xs font-bold text-foreground">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 text-rose-600 shrink-0" />
                  <span>جدول مهام ومراحل وأولويات مجدولة.</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 text-rose-600 shrink-0" />
                  <span>مقابلات تفاعلية واختبار نموذج MVP.</span>
                </div>
              </div>

              <div className="pt-2">
                <Button
                  onClick={() => handleCta('register')}
                  className="font-black text-xs h-10 px-6 gap-2 shadow-2xs bg-primary text-primary-foreground cursor-pointer"
                >
                  <span>استلم خريطة 90 يوماً بـ 99$</span>
                  <ArrowLeft className="size-3.5" />
                </Button>
              </div>
            </div>

            {/* Left Column: Visual Roadmap Frame */}
            <div className="text-right space-y-3">
              <Card className="p-0 bg-card border-0 shadow-2xs rounded-3xl overflow-hidden ring-1 ring-rose-500/30">
                
                <div className="px-4 py-3 bg-muted/60 flex items-center justify-between border-b border-border/40">
                  <div className="flex items-center gap-2">
                    <Rocket className="size-4 text-rose-600" />
                    <span className="text-xs font-black text-foreground">{ROADMAP_CARDS[roadmapIndex].month}</span>
                  </div>
                  <Badge variant="secondary" className="bg-rose-500/10 text-rose-600 font-black text-[10px] border-0">
                    {ROADMAP_CARDS[roadmapIndex].badge}
                  </Badge>
                </div>

                <div className="p-6 space-y-4 min-h-[260px] flex flex-col justify-between">
                  <h3 className="text-base font-black text-foreground">{ROADMAP_CARDS[roadmapIndex].title}</h3>

                  <div className="space-y-2 text-xs font-bold text-muted-foreground">
                    {ROADMAP_CARDS[roadmapIndex].tasks.map((task, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 p-2.5 rounded-xl bg-muted/40 text-foreground">
                        <CheckCircle2 className="size-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{task}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Swipable Navigation Arrows Bar */}
                <div className="px-5 py-3 bg-muted/40 flex items-center justify-between border-t border-border/40">
                  <span className="text-xs font-black text-muted-foreground">
                    المرحلة {roadmapIndex + 1} من {ROADMAP_CARDS.length}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setRoadmapIndex((prev) => (prev > 0 ? prev - 1 : ROADMAP_CARDS.length - 1))}
                      className="size-9 rounded-xl bg-card hover:bg-muted flex items-center justify-center text-foreground cursor-pointer shadow-2xs transition-all active:scale-95"
                      title="المرحلة السابقة (يمين)"
                    >
                      <ChevronRight className="size-5 text-rose-600" />
                    </button>
                    <button
                      onClick={() => setRoadmapIndex((prev) => (prev < ROADMAP_CARDS.length - 1 ? prev + 1 : 0))}
                      className="size-9 rounded-xl bg-card hover:bg-muted flex items-center justify-center text-foreground cursor-pointer shadow-2xs transition-all active:scale-95"
                      title="المرحلة التالية (يسار)"
                    >
                      <ChevronLeft className="size-5 text-rose-600" />
                    </button>
                  </div>
                </div>

              </Card>
            </div>

          </div>
        </section>

        {/* 7. SINGLE-PLAN PRICING BOX (99$ ONE TIME) */}
        <section id="pricing" className="container mx-auto px-4 max-w-5xl">
          <Card className="p-6 sm:p-10 bg-card border-0 shadow-2xs rounded-3xl relative overflow-hidden ring-2 ring-primary">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center text-right">
              
              {/* Right Column: Pricing Pitch */}
              <div className="space-y-6">
                <Badge className="bg-emerald-500/10 text-emerald-600 font-black text-xs px-3.5 py-1 border-0">
                  عرض واحد شامل • ادفع مرة واحدة فقط
                </Badge>

                <h2 className="text-2xl sm:text-4xl font-black text-foreground tracking-tight leading-snug">
                  كل ما تحتاجه لبناء مشروعك في عرض واحد.
                </h2>

                <div className="p-4 rounded-2xl bg-primary/10 space-y-1 border-0">
                  <span className="text-xs text-primary font-black block">السؤال الأهم لكل رائد أعمال:</span>
                  <p className="text-sm sm:text-base font-black text-foreground">
                    « هل تستحق فكرتي 99 دولارًا لأعرف إن كانت تستحق الاستثمار؟ »
                  </p>
                </div>

                <div className="space-y-1">
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl sm:text-5xl font-black text-primary font-mono">99</span>
                    <span className="text-xl font-black text-foreground">دولارًا</span>
                    <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-600 font-extrabold text-[11px] px-2.5 py-0.5 border-0 mr-2">
                      دفعة واحدة مدى الحياة
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground font-bold">
                    وصول كامل بدون أي رسوم تجديد أو اشتراكات شهريّة خفية.
                  </p>
                </div>

                <div className="space-y-2">
                  <Button
                    onClick={() => handleCta('register')}
                    size="lg"
                    className="w-full font-black text-sm h-12 gap-2 shadow-2xs bg-primary text-primary-foreground cursor-pointer hover:opacity-95"
                  >
                    <span>ابدأ ببناء مشروعك مقابل 99 دولارًا</span>
                    <ArrowLeft className="size-4" />
                  </Button>
                  <p className="text-[11px] text-muted-foreground font-bold text-center">
                    لا توجد باقات معقدة. لا توجد نسخة مجانية محدودة. باقة واحدة تحتوي على منظومة خطة كاملة
                  </p>
                </div>
              </div>

              {/* Left Column: 16 Features List */}
              <div className="space-y-3 bg-muted/40 p-6 rounded-2xl border-0">
                <h3 className="text-xs font-black text-foreground border-b border-border/40 pb-2">تشمل المنظومة بالكامل:</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-bold text-foreground">
                  {[
                    'اكتشاف الفرص والقطاعات',
                    'تحليل السوق والمنافسين',
                    'دراسة الجدوى الكاملة',
                    'نماذج بناء المشاريع',
                    'نموذج العمل التجاري',
                    'التحليل المالي والسيناريوهات',
                    'حساب نقطة التعادل',
                    'تحليل الإيرادات والتكاليف',
                    'تقييم وتصنيف المخاطر',
                    'مؤشرات جاهزية القرار',
                    'خطة تنفيذ أول 90 يومًا',
                    'مساحة المشروع المتكاملة',
                    'أدوات الهوية التجارية',
                    'مشاركة المشروع بروابط آمنة',
                    'التصدير والتقارير المكتملة',
                    'تحديثات مستمرة مجانية'
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2 p-1.5 rounded-lg bg-card shadow-2xs">
                      <CheckCircle2 className="size-3.5 text-emerald-500 shrink-0" />
                      <span className="text-[11px]">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </Card>
        </section>

        {/* 8. FAQ ACCORDION SECTION */}
        <section className="container mx-auto px-4 max-w-4xl space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <Badge className="bg-primary/10 text-primary font-extrabold text-xs px-3 py-1 border-0">
              إجابات مباشرة
            </Badge>
            <h2 className="text-2xl sm:text-4xl font-black text-foreground tracking-tight">
              الأسئلة الشائعة
            </h2>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <Card key={idx} className="bg-card border-0 shadow-2xs rounded-2xl overflow-hidden text-right">
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full p-5 text-right flex items-center justify-between gap-4 font-black text-sm sm:text-base text-foreground cursor-pointer"
                  >
                    <span>{item.q}</span>
                    <ChevronDown className={`size-4 text-primary shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-0 text-xs sm:text-sm text-muted-foreground font-medium leading-relaxed border-0">
                      {item.a}
                    </div>
                  )}
                </Card>
              );
            })}
          </div>
        </section>

        {/* 9. FINAL CALL TO ACTION */}
        <section className="container mx-auto px-4 max-w-5xl">
          <div className="p-10 sm:p-16 rounded-3xl bg-primary text-primary-foreground shadow-2xs text-center space-y-6 relative overflow-hidden">
            <div className="space-y-3 max-w-2xl mx-auto">
              <h2 className="text-2xl sm:text-4xl font-black tracking-tight leading-snug">
                كل مشروع ناجح يبدأ بقرار صحيح.
              </h2>
              <p className="text-xs sm:text-sm font-medium opacity-90 leading-relaxed">
                احصل على الوضوح الكامل لفكرتك اليوم، وجنب نفسك المخاطرة برأس المال بدون دراسة.
              </p>
            </div>

            <div>
              <Button
                onClick={() => handleCta('register')}
                size="lg"
                variant="secondary"
                className="font-black text-sm px-10 h-12 gap-2 shadow-2xs bg-white text-primary hover:bg-white/90 cursor-pointer"
              >
                <span>ابدأ ببناء مشروعك مقابل 99 دولارًا</span>
                <ArrowLeft className="size-4" />
              </Button>
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-card border-0 py-8 text-center text-xs text-muted-foreground font-medium shadow-2xs">
        <div className="container mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="size-6 rounded-lg bg-primary text-primary-foreground font-black text-xs flex items-center justify-center">
              خ
            </div>
            <span className="font-extrabold text-foreground">خطة — المنظومة العربية لتخطيط اتخاذ القرار للمشاريع</span>
          </div>
          <span>جميع الحقوق محفوظة © {new Date().getFullYear()} خطة.</span>
        </div>
      </footer>

    </div>
  );
}
