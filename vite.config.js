import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Public origin of the deployed site, no trailing slash. Set SITE_URL to
// override; on Vercel the production domain is picked up automatically.
// When neither is known, URL-dependent tags are dropped instead of guessed.
function resolveSiteUrl() {
  const explicit = process.env.SITE_URL
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL
  const raw = explicit || (vercel ? `https://${vercel}` : '')
  return raw.replace(/\/+$/, '')
}

function seoFiles() {
  const siteUrl = resolveSiteUrl()

  return {
    name: 'seo-files',
    transformIndexHtml(html) {
      if (siteUrl) return html.replaceAll('__SITE_URL__', siteUrl)
      return html
        .split('\n')
        .filter((line) => !line.includes('__SITE_URL__') && !line.includes('og:image:'))
        .join('\n')
    },
    generateBundle() {
      const robots = ['User-agent: *', 'Allow: /']
      if (siteUrl) robots.push('', `Sitemap: ${siteUrl}/sitemap.xml`)
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots.join('\n') + '\n' })

      if (siteUrl) {
        const lastmod = new Date().toISOString().slice(0, 10)
        const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${siteUrl}/</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`
        this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap })
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), seoFiles()],
  server: {
    port: Number(process.env.PORT) || 5174,
  },
})
