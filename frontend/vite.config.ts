import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  const configuredApiUrl = (env.VITE_API_URL || '').replace(/\/api\/?$/, '').replace(/\/+$/, '');
  const localApi = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(configuredApiUrl);
  const target = env.VITE_BACKEND_URL || (localApi ? configuredApiUrl : 'http://127.0.0.1:5000');

  return {
    plugins: [react()],
    server: {
      proxy: {
        '/api': {
          target,
          changeOrigin: true,
        },
      },
    },
  };
});
