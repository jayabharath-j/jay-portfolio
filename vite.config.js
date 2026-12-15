import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const siteUrl = (env.VITE_SITE_URL || 'https://jay-portfolio.hopefulglove16.chatgpt.site').replace(/\/+$/, '') + '/'
  return {
    base: './',
    plugins: [react(), {
      name: 'portfolio-seo',
      transformIndexHtml(html) {
        return html.replaceAll('__SITE_URL__', siteUrl)
      },
      generateBundle() {
        this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>' + siteUrl + '</loc></url></urlset>\n' })
        this.emitFile({ type: 'asset', fileName: 'robots.txt', source: 'User-agent: *\nAllow: /\nSitemap: ' + siteUrl + 'sitemap.xml\n' })
      }
    }],
    build: { rollupOptions: { output: { manualChunks: {
      'framework': ['react','react-dom','react-dom/client','react-router-dom'],
      'motion': ['framer-motion']
    } } } }
  }
})
