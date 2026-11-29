import type { I18nKey } from './i18n/messages/en';

export const BRAND = {
  name: 'Cortex',
  credit: 'Frankenstein-Labs',
  heroLine: 'Build what does not exist yet.',
} as const;

export const brandUnlockTitle = `Unlock ${BRAND.name}`;

export const brandVersionLabel = (version: string) => `${BRAND.name} version ${version}`;

export const brandMessageOverrides = {
  'sessionAuth.locked.unlockTitle': brandUnlockTitle,
  'aboutDialog.openChamberVersionLabel': `${BRAND.name} version {version}`,
  'pwa.installPrompt.description': `Install ${BRAND.name} for quicker access`,
  'pwa.installPrompt.installed': `${BRAND.name} installed`,
  'sessions.sidebar.footer.actions.aboutOpenChamber': `About ${BRAND.name}`,
  'chat.emptyState.draftTitle': BRAND.heroLine,
} satisfies Partial<Record<I18nKey, string>>;
