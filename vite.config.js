import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' để chạy tốt trên GitHub Pages dù repo tên gì
export default defineConfig({
  plugins: [react()],
  base: './',
});
