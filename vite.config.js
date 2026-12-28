import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// La versión publicada usa la carpeta /FlavioRomero/ como base. Con dominio propio, cambiar a base: '/'.
export default defineConfig(({ command, isPreview }) => ({
  base: command === 'build' || isPreview ? '/FlavioRomero/' : '/',
  plugins: [react()],
}));
