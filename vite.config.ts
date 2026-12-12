import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  // Allow Cloudflare Pages env vars named with or without VITE_ prefix.
  const downloadUrl = env.VITE_DOWNLOAD_URL || env.DOWNLOAD_URL || '';
  const version = env.VITE_VERSION || env.VERSION || '';

  const define: Record<string, string> = {};
  if (downloadUrl) define['import.meta.env.VITE_DOWNLOAD_URL'] = JSON.stringify(downloadUrl);
  if (version) define['import.meta.env.VITE_VERSION'] = JSON.stringify(version);

  return {
    plugins: [react(), tailwindcss()],
    server: { port: 5174 },
    build: { outDir: 'dist' },
    define,
  };
});
