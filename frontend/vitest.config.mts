import { defineConfig } from 'vitest/config';

interface TestConfiguration {
  test?: { include?: string[] };
}

export default defineConfig({
  plugins: [
    {
      name: 'rutas-windows-con-parentesis-literales',
      enforce: 'post',
      configResolved(config) {
        if (process.platform !== 'win32') return;
        const test = (config as unknown as TestConfiguration).test;
        if (test?.include) test.include = test.include.map((path) => path.replace(/[()]/g, '\\$&'));
      },
    },
  ],
});
