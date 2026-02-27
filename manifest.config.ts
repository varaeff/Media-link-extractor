import { defineManifest } from "@crxjs/vite-plugin";

export default defineManifest({
  manifest_version: 3,
  name: "Media Link Extractor",
  description: "Find and copy media links from any page",
  version: "1.0.0",
  action: { default_popup: "index.html" },
  permissions: ["activeTab", "scripting"],
  content_scripts: [
    {
      matches: ["<all_urls>"],
      js: ["src/content/index.ts"],
    },
  ],
});
