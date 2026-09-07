const STATIC_TABS = new Set([
  'home',
  'profile',
  'subscriber-hub',
  'customer-dashboard',
  'customer-projects',
  'customer-subscription',
  'customer-usage',
  'customer-activity',
  'customer-account',
  'customer-support',
  'workspace',
  'users-management',
  'admin-dashboard',
  'admin-plans',
  'admin-analytics',
  'admin-security',
  'my-plans',
  'new-plan',
  'new-plan-family',
  'new-plan-pro',
  'new-plan-mit24',
  'new-plan-bmc',
  'bmc',
  'brand-identity',
  'unicorn-benchmark',
  'platform-academy',
  'market-discovery',
  'pricing',
  'hackathon',
  'settings',
  'tasks',
  'changelog',
  'editor',
  'strategic-dashboard',
  'notifications',
  'site-map',
  'problem-engine',
  'problem-detail',
  'project-edit',
  'saved-market-items',
  'discovery-center',
  'company-deep-dive',
  'contact-us',
  'seo-content-marketing',
  'proven-projects',
  'failed-projects',
  'saas-ideas',
  'micro-saas-ideas',
  'agritech',
  'agritech-dashboard',
  'smart-farming',
  'seeds-crop-protection',
  'recycled-materials',
  'battery-materials',
  'sustainable-consumer-goods',
  'packaged-foods',
  'online-marketplaces',
  'cross-border-ecommerce',
  'social-commerce',
  'fintech',
  'digital-payments',
  'wealth-management',
  'biotechnology',
  'digital-health',
  'mental-health-services',
  'ai-platforms',
  'cloud-services-internet',
  'streaming-platforms',
  'podcast-industry',
  'digital-publishing',
  'artificial-intelligence-new',
  'pharma-dashboard',
  'healthcare-dashboard',
  'renewable-energy-integration-dashboard',
  'carbon-neutrality-tech-dashboard',
  'mental-wellness-wellbeing-dashboard',
  'longevity-biotech-performance-dashboard',
  'semiconductor-foundary-dashboard',
  'industrial-iot-automation-dashboard',
  'ev-infrastructure-dashboard',
  'medical-tourism-dashboard',
  'travel-technology-dashboard',
  'public-policy-economic-strategy-dashboard',
  'geopolitical-risk-global-trade-analysis-dashboard',
  'modular-prefab-construction-dashboard',
  'seeds-crop-protection-dashboard',
  'arab-maps',
  'startup-financing',
  'financial-calculator',
  'financial-calculator',
  'first-90-days',
  'new-plan-lean',
  'study-example-family',
  'study-example-easy',
  'study-example-mit24',
  'study-example-bmc',
  'study-example-lean',
  'project-ideas',
  'project-results',
  'project-workspace',
  'project-bmc',
  'project-brand',
  'problem-deep-dive-route',
  'company-deep-dive-route',
]);

const hasTabShape = (segment: string) =>
  STATIC_TABS.has(segment) ||
  segment.endsWith('-dashboard') ||
  segment.startsWith('admin-');

export type StudyExampleMode = 'family' | 'easy' | 'mit24' | 'bmc' | 'lean';

const STUDY_EXAMPLE_PARENT_TABS: Record<StudyExampleMode, string> = {
  family: 'new-plan-family',
  easy: 'new-plan-pro',
  mit24: 'new-plan-mit24',
  bmc: 'new-plan-bmc',
  lean: 'new-plan-lean',
};

export const getStudyExampleTab = (mode: StudyExampleMode) => `study-example-${mode}`;

export const getStudyExampleModeFromTab = (tab: string): StudyExampleMode | null => {
  const mode = tab.replace('study-example-', '');
  return Object.prototype.hasOwnProperty.call(STUDY_EXAMPLE_PARENT_TABS, mode)
    ? mode as StudyExampleMode
    : null;
};

export const getStudyExampleParentTab = (mode: StudyExampleMode) =>
  STUDY_EXAMPLE_PARENT_TABS[mode];

export const getStudyExamplePath = (mode: StudyExampleMode) =>
  `/${getStudyExampleParentTab(mode)}/example`;

export const getStudyExampleModeFromPathname = (pathname: string): StudyExampleMode | null => {
  const segments = getSegments(pathname);
  if (segments.length !== 2 || segments[1] !== 'example') return null;

  const parentEntry = Object.entries(STUDY_EXAMPLE_PARENT_TABS).find(
    ([, parentTab]) => parentTab === segments[0]
  );
  return parentEntry ? parentEntry[0] as StudyExampleMode : null;
};

export const isKnownTabPath = (pathname: string) => {
  if (getProjectIdFromAnyPath(pathname)) return true;
  if (getProblemIdFromPath(pathname)) return true;
  if (getCompanyIdFromPath(pathname)) return true;
  if (getFirst90DaysProjectId(pathname)) return true;
  if (getFinancialCalculatorProjectId(pathname)) return true;
  if (getStudyExampleModeFromPathname(pathname)) return true;

  const segments = getSegments(pathname);
  if (!segments.length) return true;

  const lastSegment = segments[segments.length - 1];
  return isIndexFile(lastSegment) || hasTabShape(lastSegment);
};

const isIndexFile = (segment: string) =>
  segment === 'index.html' || segment === 'index.php';

const getSegments = (pathname: string) =>
  pathname.split('/').filter(Boolean).map((segment) => decodeURIComponent(segment));

export const getProjectIdFromEditPath = (pathname: string) => {
  const segments = getSegments(pathname);
  if (segments.length !== 3 || segments[0] !== 'projects' || segments[2] !== 'edit') {
    return null;
  }

  return segments[1] || null;
};

export const getProjectIdFromResultsPath = (pathname: string) => {
  const segments = getSegments(pathname);
  if (segments.length < 3 || segments[0] !== 'projects') {
    return null;
  }
  if (segments[2] === 'results' || segments[2] === 'view') {
    return segments[1] || null;
  }

  return null;
};

export const getProjectIdFromWorkspacePath = (pathname: string) => {
  const segments = getSegments(pathname);
  if (segments.length >= 3 && segments[0] === 'projects' && segments[2] === 'workspace') {
    return segments[1] || null;
  }
  return null;
};

export const getProjectIdFromBmcPath = (pathname: string) => {
  const segments = getSegments(pathname);
  if (segments.length >= 3 && segments[0] === 'projects' && segments[2] === 'bmc') {
    return segments[1] || null;
  }
  return null;
};

export const getProjectIdFromBrandPath = (pathname: string) => {
  const segments = getSegments(pathname);
  if (segments.length >= 3 && segments[0] === 'projects' && segments[2] === 'brand') {
    return segments[1] || null;
  }
  return null;
};

export const getProblemIdFromPath = (pathname: string) => {
  const segments = getSegments(pathname);
  if (segments.length >= 2 && segments[0] === 'problems') {
    return segments[1] || null;
  }
  return null;
};

export const getCompanyIdFromPath = (pathname: string) => {
  const segments = getSegments(pathname);
  if (segments.length >= 2 && segments[0] === 'companies') {
    return segments[1] || null;
  }
  return null;
};

export const getProjectIdFromAnyPath = (pathname: string) =>
  getProjectIdFromEditPath(pathname) ||
  getProjectIdFromResultsPath(pathname) ||
  getProjectIdFromWorkspacePath(pathname) ||
  getProjectIdFromBmcPath(pathname) ||
  getProjectIdFromBrandPath(pathname) ||
  getFinancialCalculatorProjectId(pathname);

export const getFirst90DaysProjectId = (pathname: string) => {
  const segments = getSegments(pathname);
  if (segments.length !== 2 || segments[0] !== 'first-90-days') return null;

  return segments[1] || null;
};

export const getFirst90DaysProjectPath = (projectId: string) =>
  `/first-90-days/${encodeURIComponent(projectId)}`;

export const getFinancialCalculatorProjectId = (pathname: string) => {
  const segments = getSegments(pathname);
  if (segments.length !== 2 || segments[0] !== 'financial-calculator') return null;

  return segments[1] || null;
};

export const getFinancialCalculatorProjectPath = (projectId: string) =>
  `/financial-calculator/${encodeURIComponent(projectId)}`;

export const getTabFromPathname = (pathname: string) => {
  if (getProjectIdFromEditPath(pathname)) return 'project-edit';
  if (getProjectIdFromResultsPath(pathname)) return 'project-results';
  if (getProjectIdFromWorkspacePath(pathname)) return 'project-workspace';
  if (getProjectIdFromBmcPath(pathname)) return 'project-bmc';
  if (getProjectIdFromBrandPath(pathname)) return 'project-brand';
  if (getProblemIdFromPath(pathname)) return 'problem-deep-dive-route';
  if (getCompanyIdFromPath(pathname)) return 'company-deep-dive-route';
  if (getFirst90DaysProjectId(pathname)) return 'first-90-days';
  if (getFinancialCalculatorProjectId(pathname)) return 'financial-calculator';
  const studyExampleMode = getStudyExampleModeFromPathname(pathname);
  if (studyExampleMode) return getStudyExampleTab(studyExampleMode);

  const segments = getSegments(pathname);
  if (!segments.length) return 'home';

  const lastSegment = segments[segments.length - 1];
  if (isIndexFile(lastSegment)) return 'home';
  return hasTabShape(lastSegment) ? lastSegment : null;
};

const getBasePath = (pathname: string) => {
  if (getProjectIdFromAnyPath(pathname) || getProblemIdFromPath(pathname) || getCompanyIdFromPath(pathname)) return '';

  const segments = getSegments(pathname);
  if (!segments.length) return '';

  const lastSegment = segments[segments.length - 1];
  const baseSegments = hasTabShape(lastSegment) || isIndexFile(lastSegment) ? segments.slice(0, -1) : segments;
  
  const firstTabIdx = baseSegments.findIndex(hasTabShape);
  if (firstTabIdx !== -1) {
    baseSegments.splice(firstTabIdx);
  }

  return baseSegments.length ? `/${baseSegments.join('/')}` : '';
};

export const getTabPath = (tab: string, pathname = window.location.pathname) => {
  const studyExampleMode = getStudyExampleModeFromTab(tab);
  if (studyExampleMode) return getStudyExamplePath(studyExampleMode);

  if (tab === 'project-edit' && getProjectIdFromEditPath(pathname)) {
    return pathname;
  }

  if (tab === 'project-results' && getProjectIdFromResultsPath(pathname)) {
    return pathname;
  }

  if (tab === 'project-workspace' && getProjectIdFromWorkspacePath(pathname)) {
    return pathname;
  }

  if (tab === 'project-bmc' && getProjectIdFromBmcPath(pathname)) {
    return pathname;
  }

  if (tab === 'project-brand' && getProjectIdFromBrandPath(pathname)) {
    return pathname;
  }

  if (tab === 'problem-deep-dive-route' && getProblemIdFromPath(pathname)) {
    return pathname;
  }

  if (tab === 'company-deep-dive-route' && getCompanyIdFromPath(pathname)) {
    return pathname;
  }

  if (tab === 'first-90-days') {
    const projectId = getFirst90DaysProjectId(pathname);
    if (projectId) return getFirst90DaysProjectPath(projectId);
    return '/first-90-days';
  }

  if (tab === 'financial-calculator') {
    const projectId = getFinancialCalculatorProjectId(pathname)
      || getFirst90DaysProjectId(pathname)
      || getProjectIdFromAnyPath(pathname);
    return projectId ? getFinancialCalculatorProjectPath(projectId) : '/financial-calculator';
  }

  const basePath = getBasePath(pathname);

  if (!tab || tab === 'home') {
    return basePath ? `${basePath}/home` : '/home';
  }

  return `${basePath}/${encodeURIComponent(tab)}`;
};
