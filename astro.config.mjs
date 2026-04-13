// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: 'https://newton-ma.github.io',
  vite: {
    plugins: [tailwindcss()],
  },
});
