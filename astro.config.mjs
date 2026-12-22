import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://www.cristianfrodriguez.com",
  server: { port: Number(process.env.PORT) || 8080 },
  devToolbar: { enabled: false },
  integrations: [sitemap()],
});
