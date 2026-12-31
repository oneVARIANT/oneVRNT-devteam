/**
 * Core site configuration for oneVRNT Dev.
 *
 * Domain portability:
 * - Leave VITE_SITE_URL and VITE_DOMAIN_LABEL unset in `.env` for completely
 *   domain-agnostic static deployments.
 * - Runtime never hardcodes a deployment host so moving between domains
 *   requires zero source edits.
 */

export interface SiteConfig {
  readonly name: string;
  readonly shortBadge: string;
  readonly tagline: string;
  readonly orgRoleLabel: string;
  readonly parentOrgName: string;
  readonly established: string;
  readonly location: string;
  /**
   * [PLACEHOLDER] Update with the collective's real contact inbox once finalized.
   */
  readonly contactEmail: string;
  readonly isContactEmailPlaceholder: boolean;
  readonly siteUrl: string;
  readonly domainLabel: string;
}

function resolveSiteUrl(): string {
  const raw = import.meta.env.VITE_SITE_URL;
  return typeof raw === 'string' ? raw.trim() : '';
}

function resolveDomainLabel(): string {
  const raw = import.meta.env.VITE_DOMAIN_LABEL;
  if (typeof raw === 'string' && raw.trim().length > 0) {
    return raw.trim();
  }
  if (typeof window !== 'undefined' && window.location?.host) {
    return window.location.host;
  }
  return '';
}

const DEFAULT_MEDIA_BASE_URL = 'https://pub-a6930ff3090b4e46a3939c6bd46bbfc2.r2.dev';

export function resolveMediaUrl(assetPath: string): string {
  const raw = import.meta.env.VITE_MEDIA_BASE_URL;
  const base = (
    typeof raw === 'string' && raw.trim().length > 0 ? raw.trim() : DEFAULT_MEDIA_BASE_URL
  ).replace(/\/+$/, '');
  const cleanPath = assetPath.replace(/^\/+/, '');
  return `${base}/${cleanPath}`;
}

export const SITE_CONFIG: SiteConfig = {
  name: 'oneVRNT Dev',
  shortBadge: 'UNDER ONEVRNT',
  tagline:
    'An independent collective of four friends building software, tools, and experiments together—operating under the oneVRNT organization.',
  orgRoleLabel: 'Under oneVRNT',
  parentOrgName: 'oneVRNT',
  established: 'October 2026',
  location: 'Philippines',
  contactEmail: 'info@giyugg.org',
  isContactEmailPlaceholder: false,
  siteUrl: resolveSiteUrl(),
  domainLabel: resolveDomainLabel(),
};
