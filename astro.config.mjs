import { defineConfig, fontProviders } from "astro/config";
import { satteri } from "@astrojs/markdown-satteri";
import { figures } from "./src/lib/figures.mjs";

// Font files come from packages installed in node_modules and are copied into
// the built site, so they are served from this domain with no third-party
// request. Only the Latin file of each family is shipped: one file per family.
const local = fontProviders.local();

export default defineConfig({
  site: "https://rahul-akumar.vercel.app",
  // The dev toolbar is off so local previews show the page with nothing over it.
  devToolbar: { enabled: false },
  // Images in case studies become captioned figures (see the plugin).
  markdown: { processor: satteri({ hastPlugins: [figures] }) },
  fonts: [
    {
      // The statement.
      provider: local,
      name: "Newsreader",
      cssVariable: "--font-newsreader",
      fallbacks: ["Georgia", "serif"],
      options: {
        variants: [
          {
            src: ["@fontsource-variable/newsreader/files/newsreader-latin-opsz-normal.woff2"],
            weight: "200 800",
            style: "normal",
          },
        ],
      },
    },
    {
      // Everything else.
      provider: local,
      name: "Geist",
      cssVariable: "--font-geist",
      fallbacks: ["system-ui", "sans-serif"],
      options: {
        variants: [
          {
            src: ["@fontsource-variable/geist/files/geist-latin-wght-normal.woff2"],
            weight: "100 900",
            style: "normal",
          },
        ],
      },
    },
  ],
});
