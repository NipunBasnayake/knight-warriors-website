import enMessages from '../messages/en.json';
import siMessages from '../messages/si.json';
import type { AppLocale } from './i18n/routing';

export type SiteMessages = typeof enMessages;

const dictionaries: Record<AppLocale, SiteMessages> = {
  en: enMessages,
  si: siMessages,
};

export function getSiteMessages(locale: AppLocale): SiteMessages {
  return dictionaries[locale] ?? dictionaries.en;
}
