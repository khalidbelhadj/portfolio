import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwind from "@astrojs/tailwind";
import react from "@astrojs/react";

import vercel from "@astrojs/vercel";

// https://astro.build/config
export default defineConfig({
  site: "https://khalidbelhadj.com",
  base: "/",
  output: "server",
  markdown: { shikiConfig: { theme: "github-light" } },
  integrations: [
    mdx(),
    sitemap({ filter: (page) => !page.includes("/components") }),
    tailwind(),
    react(),
  ],
  adapter: vercel(),
});
