import { defineConfig } from 'astro/config';

// Astro 配置文档：https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // 纯静态输出：构建产物位于 dist/，可直接部署到任意静态托管服务
  output: 'static',
});
