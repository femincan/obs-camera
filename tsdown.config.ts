import { defineConfig } from 'tsdown';

export default defineConfig({
  entry: ['src/index.tsx'],
  outDir: 'dist',
  minify: true,
  exe: {
    enabled: true,
    fileName: 'server',
  },
  deps: {
    alwaysBundle: [/^hono/, /^@hono\//, /^ws$/, /^zod/],
  },
  inputOptions: {
    experimental: { importAttributes: true },
  },
});
