// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Update `site` once the campaign's real domain is pointed at Netlify —
// it drives the sitemap and the absolute OG/canonical URLs.
export default defineConfig({
  site: 'https://heather-thomason-2026.netlify.app',
  integrations: [sitemap()],
  security: {
    // Astro emits a <meta http-equiv="content-security-policy"> with a hash for
    // every script and style it generates. Hand-writing script-src in
    // netlify.toml broke the mobile menu, because Astro inlines small scripts
    // and their hashes change on every build — let the build compute them.
    csp: {
      // frame-ancestors is deliberately absent — it is ignored when delivered
      // in a <meta> tag, so it is set as a real header in netlify.toml instead.
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        "form-action 'self'",
        "base-uri 'self'",
      ],
    },
  },
  build: {
    // Netlify's form parser scans built HTML at deploy time; keeping
    // pretty URLs (/donate/index.html) makes that scan predictable.
    format: 'directory',
  },
});
