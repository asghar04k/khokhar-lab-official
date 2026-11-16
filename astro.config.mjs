import { defineConfig } from "astro/config";
export default defineConfig({
  site: "https://www.khokharlab.com",
  // Old address for the People page keeps working.
  redirects: { "/team": "/people" },
});
