const configuredApiUrl = (import.meta.env.VITE_API_URL || '').replace(/\/api\/?$/, '').replace(/\/+$/, '');
const localApi = !configuredApiUrl || /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(configuredApiUrl);

export const API_URL = import.meta.env.DEV && localApi
  ? ''
  : configuredApiUrl || 'http://127.0.0.1:5000';
