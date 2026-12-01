const appLang = process.env['APP_LANG'] ?? 'en-US';

export const buildDefines = {
  __APP_LANG__: JSON.stringify(appLang),
} as const;
