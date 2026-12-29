import { en } from './en';
import { fr } from './fr';
import type { Locale, SiteContent } from './types';

export const locales: Locale[] = ['en', 'fr'];

export function getContent(locale: Locale): SiteContent {
  return locale === 'fr' ? fr : en;
}

export function isLocale(value: string | undefined): value is Locale {
  return value === 'en' || value === 'fr';
}

export function otherLocale(locale: Locale): Locale {
  return locale === 'en' ? 'fr' : 'en';
}

export const links = {
  linkedin: 'https://www.linkedin.com/in/christian-okitapoy-23b09336',
  github: 'https://github.com/okitapoy',
  email: 'okitapoydev@gmail.com',
};

export function workPath(locale: Locale, slug: string): string {
  return locale === 'fr' ? `/fr/projets/${slug}` : `/work/${slug}`;
}

export function alternatePath(locale: Locale, pathname: string): string {
  const path = pathname.replace(/\/$/, '') || '/';

  if (locale === 'en') {
    if (path === '/') return '/fr';
    if (path === '/work') return '/fr/projets';
    if (path === '/experience') return '/fr/experience';
    if (path === '/resume') return '/fr/cv';
    if (path === '/contact') return '/fr/contact';
    if (path === '/work/mozaik-first-registration') return '/fr/projets/mozaik-premiere-inscription';
    if (path === '/work/healthcare-workflow') return '/fr/projets/workflow-sante';
    return '/fr';
  }

  if (path === '/fr') return '/';
  if (path === '/fr/projets') return '/work';
  if (path === '/fr/experience') return '/experience';
  if (path === '/fr/cv') return '/resume';
  if (path === '/fr/contact') return '/contact';
  if (path === '/fr/projets/mozaik-premiere-inscription') return '/work/mozaik-first-registration';
  if (path === '/fr/projets/workflow-sante') return '/work/healthcare-workflow';
  return '/';
}
