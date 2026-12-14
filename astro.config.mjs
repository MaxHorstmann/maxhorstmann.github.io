import { defineConfig } from 'astro/config';
import expressiveCode from 'astro-expressive-code';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://maxhorstmann.net',
  // Jekyll served every post at /blog/YYYY/MM/DD/slug/ — keep that shape.
  trailingSlash: 'always',
  redirects: {
    // Pre-Jekyll WordPress URL that was already redirected by jekyll-redirect-from.
    '/2014/01/31/why-dart-should-learn-json-while-its-still-young/':
      '/blog/2014/01/31/why-dart-should-learn-json-while-its-still-young/',
  },
  integrations: [
    expressiveCode({
      themes: ['github-light', 'tokyo-night'],
      themeCssSelector: (theme) =>
        theme.type === 'dark' ? '[data-theme="dark"]' : '[data-theme="light"]',
      useDarkModeMediaQuery: false,
      styleOverrides: {
        borderRadius: '0.5rem',
        codeFontFamily: "'JetBrains Mono Variable', ui-monospace, SFMono-Regular, Menlo, monospace",
        codeFontSize: '0.875rem',
        codeLineHeight: '1.6',
        uiFontFamily: "'Space Grotesk Variable', system-ui, sans-serif",
        frames: { shadowColor: 'transparent' },
      },
    }),
    mdx(),
    sitemap(),
  ],
});
