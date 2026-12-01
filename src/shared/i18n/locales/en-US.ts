import type { MessageKey } from '../i18n-keys.ts';

/**
 * @module locales/en-US
 * @description English (United States) translation dictionary.
 */
export const enUS: Record<MessageKey, string> = {
  'ui.loading':              'Loading...',
  'ui.welcome':              'Hello, {displayName}',
  'errors.init_failed':      'LIFF initialization failed.',
  'errors.invalid_config':   'Invalid LIFF configuration.',
  'errors.invalid_argument': 'An invalid argument was provided.',
  'errors.unauthorized':     'Authorization is required to perform this action.',
  'errors.forbidden':        'You do not have the required permission, or this feature is not supported in the current environment.',
  'errors.unknown':          'An unknown error occurred.',
  'errors.http_400':         'The request could not be processed.',
  'errors.http_401':         'Authentication failed.',
  'errors.http_403':         'You are not allowed to access this resource.',
  'errors.http_429':         'Too many requests. Please try again later.',
  'errors.http_500':         'The server encountered an error.',
  'errors.load_data':        'Failed to load data.',
  'errors.network_error':    'Network error. Please try again later.',
  'errors.invalid_email':    'Invalid email format.'
};