const normalizeProjectBuildMode = (mode?: string | null) => {
  switch (mode) {
    case 'family':
      return 'family';
    case 'easy':
    case 'pro':
    case 'professional':
      return 'easy';
    case 'mit24':
    case 'mit':
      return 'mit24';
    case 'bmc':
      return 'bmc';
    case 'lean':
    case 'lean_startup':
      return 'lean';
    default:
      return null;
  }
};

export const getProjectEditPath = (projectId: string, mode?: string | null) => {
  const path = `/projects/${encodeURIComponent(projectId)}/edit`;
  const normalizedMode = normalizeProjectBuildMode(mode);
  return normalizedMode ? `${path}?mode=${normalizedMode}` : path;
};

export const getProjectResultsPath = (projectId: string) =>
  `/projects/${encodeURIComponent(projectId)}/results`;

export const getProjectWorkspacePath = (projectId: string) =>
  `/projects/${encodeURIComponent(projectId)}/workspace`;

export const getProjectBmcPath = (projectId: string) =>
  `/projects/${encodeURIComponent(projectId)}/bmc`;

export const getProjectBrandPath = (projectId: string) =>
  `/projects/${encodeURIComponent(projectId)}/brand`;

export const getProblemDetailPath = (problemId: string) =>
  `/problems/${encodeURIComponent(problemId)}`;

export const getCompanyDetailPath = (companyId: string) =>
  `/companies/${encodeURIComponent(companyId)}`;
