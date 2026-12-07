import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => ({
  plugins: [react()],
  // Native Android uses the app root; GitHub Pages needs the repository subpath.
  base: mode === 'pages' ? '/alshamasi-sport-app/' : '/',
}));
