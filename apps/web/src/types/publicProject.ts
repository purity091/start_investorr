export type PublicProjectSource = 'proven' | 'failed';

export interface PublicProjectCompany {
  name?: string;
  business_model?: string;
  location?: string;
}

/**
 * Stable fields shared by the public project index and its detail payloads.
 * The index signature keeps forward compatibility with newly added dataset fields
 * without weakening the component boundary to `any`.
 */
export interface PublicProject {
  id?: string;
  slug?: string;
  name?: string;
  title?: string;
  headline?: string;
  description?: string;
  summary?: string;
  category?: string;
  sourceStatus?: PublicProjectSource;
  company?: PublicProjectCompany;
  [key: string]: unknown;
}
