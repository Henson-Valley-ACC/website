// @ts-check
import { defineConfig } from 'astro/config';

// In GitHub Actions these come from actions/configure-pages, so the site keeps
// working if the committee later adds a custom domain (base path becomes "").
const site = process.env.SITE_URL || 'https://henson-valley-acc.github.io';
const base = process.env.BASE_PATH ?? '/website';
const basePrefix = base.replace(/\/$/, '');

/**
 * Pages CMS writes uploaded file paths as "/uploads/..." or "/files/...".
 * On GitHub Pages the site lives under /website, so prefix site-relative
 * links and images inside Markdown bodies with the base path.
 * @param {string} value
 */
function withBase(value) {
  if (!basePrefix || !value.startsWith('/') || value.startsWith('//')) return value;
  if (value === basePrefix || value.startsWith(basePrefix + '/')) return value;
  return basePrefix + value;
}

/** @param {any} node */
function prefixUrls(node) {
  if (node.type === 'element' && node.properties) {
    for (const key of ['href', 'src']) {
      if (typeof node.properties[key] === 'string') node.properties[key] = withBase(node.properties[key]);
    }
  }
  if (node.children) node.children.forEach(prefixUrls);
}

export default defineConfig({
  site,
  base: base || undefined,
  markdown: {
    rehypePlugins: [() => (tree) => prefixUrls(tree)],
  },
});
