import { defineConfig } from 'vite';

// GitHub Pages serves project sites from /<repository-name>/.
// The deployment workflow supplies BASE_PATH automatically.
export default defineConfig({
  base: process.env.BASE_PATH ? `/${process.env.BASE_PATH}/` : '/',
});
