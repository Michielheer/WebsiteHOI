import { defineConfig } from "astro/config";
import cloudflare from "@astrojs/cloudflare";
import tailwindcss from "@tailwindcss/vite";

// Webflow Cloud mount de app op een pad binnen de environment. Staat de app op
// de root van het domein, dan blijft dit "/". Mount Webflow op bijvoorbeeld
// /app, zet dan MOUNT_PATH=/app in de variabelen van die environment.
const mountPath = process.env.MOUNT_PATH || "/";

// STATIC=1 levert een kale map met HTML/CSS/JS voor elke gewone webhost.
// Zonder die vlag bouwen we de Worker-variant die Webflow Cloud verwacht.
const staticBuild = process.env.STATIC === "1";

export default defineConfig({
  site: "https://houseofintelligence.tech",
  base: mountPath,
  trailingSlash: "ignore",
  compressHTML: true,
  ...(staticBuild
    ? { output: "static" }
    : {
        output: "server",
        adapter: cloudflare({ platformProxy: { enabled: true } }),
      }),
  vite: {
    plugins: [tailwindcss()],
  },
});
