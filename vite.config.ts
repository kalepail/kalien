import path from "node:path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { cloudflare } from "@cloudflare/vite-plugin";
import { formatPageTitle, publicPageMetadata, SITE_URL } from "./src/lib/page-metadata";
import { homeFallbackHtml, pageFallbackHtml } from "./src/lib/page-fallback";

const EMPTY_ROOT = '<div id="root"></div>';

function withRootFallback(source: string, html: string | undefined): string {
  return html ? source.replace(EMPTY_ROOT, `<div id="root">${html}</div>`) : source;
}

function publicPageHtml(): Plugin {
  return {
    name: "kalien:public-page-html",
    apply: "build",
    applyToEnvironment: (environment) => environment.name === "client",
    generateBundle: {
      order: "post",
      handler(_, bundle) {
        const index = bundle["index.html"];
        if (index?.type !== "asset" || typeof index.source !== "string") {
          this.error("Expected Vite to generate index.html before emitting public page HTML");
        }
        if (!index.source.includes(EMPTY_ROOT)) {
          this.error(`Expected ${EMPTY_ROOT} in index.html for the crawler fallback`);
        }
        const template = index.source;
        index.source = withRootFallback(template, homeFallbackHtml);

        // Workers serves route.html at /route with its default HTML handling.
        for (const page of Object.values(publicPageMetadata)) {
          const title = formatPageTitle(page.subtitle);
          const url = new URL(page.path, SITE_URL).href;
          const source = withRootFallback(template, pageFallbackHtml[page.path])
            .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
            .replace(/(rel="canonical" href="|property="og:url" content=")[^"]*"/g, `$1${url}"`)
            .replace(
              /((?:property="og:title"|name="twitter:title")\s+content=")[^"]*"/g,
              `$1${title}"`,
            )
            .replace(
              /((?:name="description"|property="og:description"|name="twitter:description")\s+content=")[^"]*"/g,
              `$1${page.description}"`,
            );
          this.emitFile({ type: "asset", fileName: `${page.path.slice(1)}.html`, source });
        }
      },
    },
  };
}

export default defineConfig({
  plugins: [tailwindcss(), react(), cloudflare(), publicPageHtml()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    watch: {
      ignored: [
        "**/autopilot/**",
        "**/cli/**",
        "**/kalien-contract/**",
        "**/kalien-verifier/**",
        "**/scripts/**",
        "**/batch-results/**",
        "**/generated-tapes/**",
        "**/test-fixtures/**",
        "**/tests/**",
        "**/docs/**",
        "**/dist/**",
      ],
    },
  },
});
