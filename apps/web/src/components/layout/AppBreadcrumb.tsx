import React from 'react';

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '../ui/breadcrumb';
import {
  getStudyExampleModeFromTab,
  getStudyExampleParentTab,
} from '../../utils/routes';
import { DISCOVERY_DATA } from '../features/discovery/DiscoveryCenter';

const SECTOR_BREADCRUMB_MAP: Record<string, { label: string; groupTitle: string }> = {};
DISCOVERY_DATA.forEach((group) => {
  group.sectors.forEach((sec) => {
    SECTOR_BREADCRUMB_MAP[sec.id] = {
      label: sec.label,
      groupTitle: group.title,
    };
  });
});

interface BreadcrumbNode {
  label: string;
  tab?: string;
}

interface AppBreadcrumbProps {
  activeTab: string;
  subTabLabel?: string | null;
  projectName?: string | null;
  projectBuildTab?: string | null;
  setActiveTab: (tab: string) => void;
}

const TAB_LABELS: Record<string, string> = {
  home: 'الرئيسية',
  'my-plans': 'مشاريعي',
  'subscriber-hub': 'مركز المشترك',
  'new-plan': 'بناء دراسة جدوى مشروع',
  'new-plan-family': 'النموذج السهل',
  'new-plan-pro': 'النموذج الاحترافي',
  'new-plan-mit24': 'MIT 24 Steps',
  'new-plan-bmc': 'بناء نموذج العمل BMC',
  'new-plan-lean': 'منهجية Lean Startup',
  'study-example-family': 'مثال النموذج السهل',
  'study-example-easy': 'مثال النموذج الاحترافي',
  'study-example-mit24': 'مثال MIT 24 Steps',
  'study-example-bmc': 'مثال نموذج العمل BMC',
  'study-example-lean': 'مثال Lean Startup',
  'market-discovery': 'استكشاف قطاعات السوق',
  'advertising-dashboard': 'قطاع الإعلانات والتسويق',
  'agriculture-dashboard': 'قطاع الزراعة والأغذية',
  'tech-dashboard': 'قطاع التقنية والبرمجيات',
  'fintech-dashboard': 'قطاع التقنية المالية',
  'ecommerce-dashboard': 'قطاع التجارة الإلكترونية',
  'healthcare-dashboard': 'قطاع الرعاية الصحية',
  'realestate-dashboard': 'قطاع العقارات والبناء',
  'energy-dashboard': 'قطاع الطاقة والبيئة',
  'education-dashboard': 'قطاع التعليم والتدريب',
  'logistics-dashboard': 'قطاع النقل واللوجستيات',
  'pharma-dashboard': 'سوق الأدوية والتصنيع الدوائي',
  'renewable-energy-integration-dashboard': 'البنية التحتية للطاقة المتجددة',
  'carbon-neutrality-tech-dashboard': 'تقنيات الحياد الكربوني',
  'mental-wellness-wellbeing-dashboard': 'الصحة النفسية والرفاهية',
  'longevity-biotech-performance-dashboard': 'طول العمر والأداء البشري',
  'semiconductor-foundary-dashboard': 'أشباه الموصلات والرقائق',
  'industrial-iot-automation-dashboard': 'الأتمتة وإنترنت الأشياء الصناعي',
  'ev-infrastructure-dashboard': 'البنية التحتية للمركبات الكهربائية',
  'medical-tourism-dashboard': 'السياحة العلاجية',
  'travel-technology-dashboard': 'تقنيات السفر والسياحة الذكية',
  'public-policy-economic-strategy-dashboard': 'الاستراتيجيات الاقتصادية والسياسة العامة',
  'geopolitical-risk-global-trade-analysis-dashboard': 'المخاطر الجيوسياسية والتجارة العالمية',
  'modular-prefab-construction-dashboard': 'البناء المعياري والمسبق الصنع',
  'seeds-crop-protection-dashboard': 'البذور وحماية المحاصيل',
  'alcoholic-beverages-dashboard': 'المشروبات الكحولية',
  'cannabis-dashboard': 'صناعة القنب',
  'tobacco-dashboard': 'صناعة التبغ',
  'love-sex-dashboard': 'العلاقات والصحة الجنسية',
  'pulp-paper-dashboard': 'صناعة الورق واللب',
  'apparel-shoes-dashboard': 'الأزياء والأحذية',
  'garden-patio-dashboard': 'الحدائق والمساحات الخارجية',
  'home-improvement-dashboard': 'تحسين المنازل',
  'non-alcoholic-beverages-dashboard': 'المشروبات غير الكحولية',
  'pet-supplies-dashboard': 'مستلزمات الحيوانات الأليفة',
  'toys-dashboard': 'الألعاب',
  'medical-technology-dashboard': 'التقنيات الطبية',
  'state-of-health-dashboard': 'حالة الصحة العالمية',
  'communications-dashboard': 'الاتصالات',
  'cyber-crime-security-dashboard': 'الأمن والجرائم الإلكترونية',
  'internet-demographics-dashboard': 'ديموغرافيا الإنترنت',
  'mobile-internet-apps-dashboard': 'تطبيقات الإنترنت والهواتف',
  'online-search-dashboard': 'البحث عبر الإنترنت',
  'online-video-entertainment-dashboard': 'الفيديو والترفيه الرقمي',
  'reach-traffic-dashboard': 'الوصول وحركة الزيارات',
  'social-media-dashboard': 'وسائل التواصل الاجتماعي',
  'celebrities-dashboard': 'المشاهير',
  'family-friends-dashboard': 'العائلة والأصدقاء',
  'personality-behavior-dashboard': 'الشخصية والسلوك',
  'holidays-dashboard': 'العطلات والمناسبات',
  'mental-health-wellbeing-economy-dashboard': 'اقتصاد الصحة النفسية والرفاهية',
  'longevity-human-performance-dashboard': 'طول العمر والأداء البشري',
  'rolling-stock-dashboard': 'معدات السكك الحديدية',
  'shipbuilding-dashboard': 'بناء السفن',
  'vehicle-manufacturing-dashboard': 'تصنيع المركبات',
  'advanced-robotics-manufacturing-dashboard': 'الروبوتات والتصنيع المتقدم',
  'proptech-dashboard': 'التقنية العقارية',
  'smart-cities-development-dashboard': 'تطوير المدن الذكية',
  'general-merchandise-dashboard': 'السلع العامة',
  'health-hygiene-dashboard': 'الصحة والنظافة',
  'office-supplies-dashboard': 'المستلزمات المكتبية',
  'private-label-dashboard': 'العلامات التجارية الخاصة',
  'retail-technology-dashboard': 'تقنيات البيع بالتجزئة',
  'shopping-behavior-dashboard': 'سلوك التسوق',
  'sports-leisure-retail-dashboard': 'تجزئة الرياضة والترفيه',
  'subscriptions-direct-selling-dashboard': 'الاشتراكات والبيع المباشر',
  'wholesale-dashboard': 'تجارة الجملة',
  'ecommerce-logistics-fulfillment-dashboard': 'لوجستيات التجارة الإلكترونية والتنفيذ',
  'omnichannel-retail-systems-dashboard': 'أنظمة البيع متعددة القنوات',
  'geography-nature-dashboard': 'الجغرافيا والطبيعة',
  'historical-data-dashboard': 'البيانات التاريخية',
  'religion-dashboard': 'الدراسات الدينية',
  'population-analytics-demographic-intelligence-dashboard': 'تحليلات السكان والذكاء الديموغرافي',
  'gambling-dashboard': 'الألعاب والرهان',
  'hobbies-dashboard': 'الهوايات',
  'parks-outdoors-dashboard': 'الحدائق والأنشطة الخارجية',
  'professional-sports-dashboard': 'الرياضات الاحترافية',
  'sports-analytics-performance-tech-dashboard': 'تحليلات الرياضة وتقنيات الأداء',
  'consumer-electronics-dashboard': 'الإلكترونيات الاستهلاكية',
  'hardware-dashboard': 'الأجهزة والمعدات',
  'household-appliances-dashboard': 'الأجهزة المنزلية',
  'api-governance-infrastructure-dashboard': 'حوكمة واجهات البرمجة والبنية التحتية',
  'geopolitical-risk-analysis-dashboard': 'تحليل المخاطر الجيوسياسية',
  'ecommerce-key-figures-dashboard': 'المؤشرات الرئيسية للتجارة الإلكترونية',
  'aviation-dashboard': 'الطيران',
  'water-transport-dashboard': 'النقل المائي',
  'emissions-dashboard': 'الانبعاثات',
  'greentech-dashboard': 'التقنيات الخضراء',
  'carbon-capture-climate-tech-dashboard': 'احتجاز الكربون وتقنيات المناخ',
  'problem-engine': 'المشكلات والفرص',
  'problem-detail': 'تفاصيل المشكلة',
  'problem-deep-dive-route': 'تحليل المشكلة',
  'saved-market-items': 'المحفوظات',
  'admin-plans': 'إدارة الباقات',
  'unicorn-benchmark': 'رادار اليونيكورن',
  'brand-identity': 'الهوية البصرية',
  'project-brand': 'هوية المشروع',
  bmc: 'نموذج العمل BMC',
  'project-edit': 'محرر دراسة الجدوى',
  'editor': 'محرر دراسة الجدوى',
  workspace: 'مساحة المشروع',
  'strategic-dashboard': 'نتائج دراسة الجدوى',
  'project-results': 'نتائج دراسة الجدوى',
  'project-workspace': 'مساحة المشروع',
  'project-bmc': 'نموذج العمل BMC',
  'results-family': 'نتيجة النموذج السهل',
  'results-pro': 'نتيجة النموذج الاحترافي',
  'results-mit24': 'نتيجة MIT 24 Steps',
  'results-bmc': 'نتيجة نموذج العمل BMC',
  'results-lean': 'نتيجة Lean Startup',
  pricing: 'اشتراكي',
  profile: 'ملف التعريف',
  settings: 'ملف التعريف',
  'customer-dashboard': 'حسابي الشخصي',
  'customer-projects': 'مشاريعي',
  'customer-subscription': 'اشتراكي',
  'customer-usage': 'استخدام الاشتراك',
  'customer-activity': 'النشاط',
  'customer-account': 'ملف التعريف',
  'customer-support': 'الدعم',
  notifications: 'التنبيهات',
  tasks: 'المهام',
  changelog: 'سجل التحديثات',
  'contact-us': 'تواصل معنا',
  'site-map': 'خريطة الموقع',
  'discovery-center': 'مركز الاستكشاف',
  'company-deep-dive': 'تحليل شركة',
  'company-deep-dive-route': 'تحليل الشركة',
  'platform-academy': 'أكاديمية المنصة',
  'arab-maps': 'خرائط العالم العربي',
  'startup-financing': 'تمويل الشركات الناشئة',
  'financial-calculator': 'الحاسبة المالية',
  'first-90-days': 'خطة أول 90 يوماً',
  'seo-content-marketing': 'تحسين الظهور والمحتوى SEO',
  agritech: 'التقنيات الزراعية Agritech',
  'smart-farming': 'الزراعة الذكية',
  'seeds-crop-protection': 'البذور وحماية المحاصيل',
  'recycled-materials': 'المواد المعاد تدويرها',
  'battery-materials': 'مواد البطاريات',
  'sustainable-consumer-goods': 'السلع الاستهلاكية المستدامة',
  'packaged-foods': 'الأغذية المعبأة',
  'online-marketplaces': 'الأسواق الإلكترونية',
  'cross-border-ecommerce': 'التجارة الإلكترونية العابرة للحدود',
  'social-commerce': 'التجارة الاجتماعية',
  fintech: 'التقنية المالية Fintech',
  'digital-payments': 'المدفوعات الرقمية',
  'wealth-management': 'إدارة الثروات',
  biotechnology: 'التقنية الحيوية',
  'digital-health': 'الصحة الرقمية',
  'mental-health-services': 'خدمات الصحة النفسية',
  'ai-platforms': 'منصات الذكاء الاصطناعي',
  'cloud-services-internet': 'الخدمات السحابية والإنترنت',
  'streaming-platforms': 'منصات البث',
  'podcast-industry': 'صناعة البودكاست',
  'digital-publishing': 'النشر الرقمي',
  'artificial-intelligence-new': 'الذكاء الاصطناعي',
  hackathon: 'الهاكاثون',
  'admin-dashboard': 'لوحة الإدارة',
  'users-management': 'المستخدمون',
  'admin-analytics': 'تحليلات المنصة',
  'admin-security': 'الأمان',
  'proven-projects': 'أفكار شركات ناجحة',
  'failed-projects': 'شركات فشلت (Post-Mortem)',
  'saas-ideas': 'أفكار SaaS',
  'micro-saas-ideas': 'أفكار Micro-SaaS',
  'project-ideas': 'أفكار مشاريع',
};

function getTabLabel(activeTab: string, subTabLabel?: string | null) {
  if (subTabLabel && !activeTab.startsWith('new-plan-')) return subTabLabel;
  if (TAB_LABELS[activeTab]) return TAB_LABELS[activeTab];
  if (activeTab.endsWith('-dashboard')) return formatDashboardLabel(activeTab);
  return 'الصفحة الحالية';
}

export const getAppTabLabel = getTabLabel;

function getBreadcrumbNodes(
  activeTab: string,
  subTabLabel?: string | null,
  projectName?: string | null,
  projectBuildTab?: string | null,
): BreadcrumbNode[] {
  const currentLabel = getTabLabel(activeTab, subTabLabel);

  if (activeTab === 'home') {
    return [{ label: 'الرئيسية', tab: 'home' }];
  }

  if (activeTab.startsWith('admin-') || activeTab === 'users-management') {
    return [
      { label: 'الرئيسية', tab: 'home' },
      { label: 'الإدارة', tab: 'admin-dashboard' },
      { label: currentLabel, tab: activeTab },
    ];
  }

  if (
    activeTab.startsWith('customer-') ||
    ['profile', 'settings', 'pricing'].includes(activeTab)
  ) {
    const accountRoot = activeTab === 'pricing' || activeTab.includes('subscription') || activeTab.includes('usage')
      ? 'pricing'
      : activeTab === 'profile' || activeTab === 'settings' || activeTab === 'customer-account'
        ? 'profile'
        : 'customer-dashboard';

    return [
      { label: 'الرئيسية', tab: 'home' },
      { label: 'الحساب', tab: accountRoot },
      { label: currentLabel, tab: activeTab },
    ];
  }

  if (activeTab === 'new-plan') {
    const nodes: BreadcrumbNode[] = [
      { label: 'الرئيسية', tab: 'home' },
      { label: 'بناء دراسة جدوى مشروع', tab: 'new-plan' },
    ];
    if (subTabLabel) nodes.push({ label: subTabLabel, tab: 'new-plan' });
    return nodes;
  }

  const studyExampleMode = getStudyExampleModeFromTab(activeTab);
  if (studyExampleMode) {
    const parentTab = getStudyExampleParentTab(studyExampleMode);
    return [
      { label: 'الرئيسية', tab: 'home' },
      { label: 'بناء دراسة جدوى مشروع', tab: 'new-plan' },
      { label: TAB_LABELS[parentTab] || parentTab, tab: parentTab },
      { label: currentLabel },
    ];
  }

  const studyBuildTabs = new Set([
    'new-plan-family',
    'new-plan-pro',
    'new-plan-mit24',
    'new-plan-bmc',
    'new-plan-lean',
    'project-edit',
    'editor',
    'workspace',
    'strategic-dashboard',
    'project-results',
    'project-workspace',
    'project-bmc',
    'results-family',
    'results-pro',
    'results-mit24',
    'results-bmc',
    'results-lean',
    'first-90-days',
  ]);

  if (studyBuildTabs.has(activeTab)) {
    const nodes: BreadcrumbNode[] = [
      { label: 'الرئيسية', tab: 'home' },
      { label: 'بناء دراسة جدوى مشروع', tab: 'new-plan' },
      { label: currentLabel, tab: activeTab },
    ];

    if (activeTab === 'project-edit' && projectName?.trim()) {
      nodes.push({ label: projectName.trim() });
    }

    if (activeTab === 'project-edit' && projectBuildTab) {
      nodes[2].tab = projectBuildTab;
    }

    return nodes;
  }

  // Market Sector Discovery & Sector Dashboards
  const sectorInfo = SECTOR_BREADCRUMB_MAP[activeTab];
  if (
    activeTab === 'market-discovery' ||
    sectorInfo ||
    (activeTab.endsWith('-dashboard') && !['admin-dashboard', 'customer-dashboard', 'strategic-dashboard'].includes(activeTab))
  ) {
    if (activeTab === 'market-discovery') {
      return [
        { label: 'الرئيسية', tab: 'home' },
        { label: 'استكشاف قطاعات السوق', tab: 'market-discovery' },
      ];
    }

    const sectorTitle = subTabLabel || sectorInfo?.label || currentLabel;

    return [
      { label: 'الرئيسية', tab: 'home' },
      { label: 'استكشاف قطاعات السوق', tab: 'market-discovery' },
      { label: sectorTitle, tab: activeTab },
    ];
  }

  // Problems & Opportunities Engine
  if (
    activeTab === 'problem-engine' ||
    activeTab === 'problem-detail' ||
    activeTab === 'problem-deep-dive-route'
  ) {
    if (activeTab === 'problem-engine') {
      return [
        { label: 'الرئيسية', tab: 'home' },
        { label: 'المشكلات والفرص', tab: 'problem-engine' },
      ];
    }
    return [
      { label: 'الرئيسية', tab: 'home' },
      { label: 'المشكلات والفرص', tab: 'problem-engine' },
      { label: currentLabel, tab: activeTab },
    ];
  }

  if (['saved-market-items', 'discovery-center', 'company-deep-dive'].includes(activeTab)) {
    if (activeTab === 'discovery-center') {
      return [
        { label: 'الرئيسية', tab: 'home' },
        { label: 'مركز الاستكشاف', tab: 'discovery-center' },
      ];
    }

    return [
      { label: 'الرئيسية', tab: 'home' },
      { label: 'مركز الاستكشاف', tab: 'discovery-center' },
      { label: currentLabel, tab: activeTab },
    ];
  }

  if (
    [
      'proven-projects',
      'failed-projects',
      'saas-ideas',
      'micro-saas-ideas',
      'project-ideas',
    ].includes(activeTab)
  ) {
    if (activeTab === 'project-ideas') {
      return [
        { label: 'الرئيسية', tab: 'home' },
        { label: 'أفكار مشاريع', tab: 'project-ideas' },
      ];
    }

    if (subTabLabel && ['proven-projects', 'failed-projects', 'saas-ideas', 'micro-saas-ideas'].includes(activeTab)) {
      return [
        { label: 'الرئيسية', tab: 'home' },
        { label: 'أفكار مشاريع', tab: 'project-ideas' },
        { label: TAB_LABELS[activeTab] || currentLabel, tab: activeTab },
        { label: subTabLabel, tab: activeTab },
      ];
    }

    return [
      { label: 'الرئيسية', tab: 'home' },
      { label: 'أفكار مشاريع', tab: 'project-ideas' },
      { label: currentLabel, tab: activeTab },
    ];
  }

  if (
    [
      'brand-identity',
      'project-brand',
      'bmc',
      'unicorn-benchmark',
      'workspace',
      'editor',
      'strategic-dashboard',
      'company-deep-dive-route',
    ].includes(activeTab)
  ) {
    const toolsRoot = activeTab === 'company-deep-dive-route' ? 'discovery-center' : 'workspace';
    const toolsLabel = toolsRoot === 'discovery-center' ? 'مركز الاستكشاف' : 'أدوات المشروع';
    return [
      { label: 'الرئيسية', tab: 'home' },
      { label: toolsLabel, tab: toolsRoot },
      { label: currentLabel, tab: activeTab },
    ];
  }

  return [
    { label: 'الرئيسية', tab: 'home' },
    { label: currentLabel, tab: activeTab },
  ];
}

function formatDashboardLabel(tab: string) {
  return tab
    .replace(/-dashboard$/, '')
    .split('-')
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

export function AppBreadcrumb({ activeTab, subTabLabel, projectName, projectBuildTab, setActiveTab }: AppBreadcrumbProps) {
  const nodes = getBreadcrumbNodes(activeTab, subTabLabel, projectName, projectBuildTab);

  return (
    <div dir="rtl" className="block bg-background px-3 py-1.5 shadow-2xs sm:px-6 sm:py-2 lg:px-8">
      <Breadcrumb>
        <BreadcrumbList className="flex-nowrap overflow-x-auto text-xs sm:text-sm scrollbar-none">
          {nodes.map((node, index) => {
            const isLast = index === nodes.length - 1;
            const key = `${node.tab ?? node.label}-${index}`;

            return (
              <React.Fragment key={key}>
                <BreadcrumbItem>
                  {isLast || !node.tab ? (
                    <BreadcrumbPage>{node.label}</BreadcrumbPage>
                  ) : (
                    <BreadcrumbLink asChild>
                      <button
                        type="button"
                        onClick={() => setActiveTab(node.tab!)}
                        className="rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
                      >
                        {node.label}
                      </button>
                    </BreadcrumbLink>
                  )}
                </BreadcrumbItem>
                {!isLast ? <BreadcrumbSeparator /> : null}
              </React.Fragment>
            );
          })}
        </BreadcrumbList>
      </Breadcrumb>
    </div>
  );
}
