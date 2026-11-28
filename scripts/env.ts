const liffId = process.env['LIFF_ID'];

if (!liffId) {
  console.error('LIFF_ID is required. Copy .env.development.example to .env.development and set it.');
  process.exit(1);
}

const appLang = process.env['APP_LANG'] ?? 'en-US';

export const buildDefines = {
  __LIFF_ID__: JSON.stringify(liffId),
  __APP_LANG__: JSON.stringify(appLang),
} as const;
