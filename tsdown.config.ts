import { defineConfig } from 'tsdown';

export default defineConfig({
  entry: ['src/index.tsx'],
  outDir: 'dist',
  minify: true,
  exe: {
    enabled: true,
    fileName: 'server',
  },
  inputOptions: {
    experimental: { importAttributes: true },
  },
});
