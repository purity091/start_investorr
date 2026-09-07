export const getProjectEditPath = (projectId: string) =>
  `/projects/${encodeURIComponent(projectId)}/edit`;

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
