import { fileURLToPath, URL } from 'node:url'
import { defineConfig, loadEnv, type HtmlTagDescriptor, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * SEO tags that need the site's absolute URL. No production domain is
 * configured yet: set VITE_SITE_URL (e.g. in .env.production or the
 * deployment environment) to emit the canonical link and absolute og:url /
 * og:image. Without it, only a relative og:image placeholder is emitted.
 */
function siteUrlTags(siteUrl: string | undefined): Plugin {
  const base = siteUrl?.replace(/\/+$/, '')
  return {
    name: 'portfolio-site-url-tags',
    transformIndexHtml() {
      const tags: HtmlTagDescriptor[] = []
      const meta = (attrs: Record<string, string>) => tags.push({ tag: 'meta', attrs, injectTo: 'head' })
      const image = base ? `${base}/og-image.png` : '/og-image.png'
      if (base) {
        tags.push({ tag: 'link', attrs: { rel: 'canonical', href: `${base}/` }, injectTo: 'head' })
        meta({ property: 'og:url', content: `${base}/` })
      }
      meta({ property: 'og:image', content: image })
      meta({ property: 'og:image:width', content: '1200' })
      meta({ property: 'og:image:height', content: '630' })
      meta({ property: 'og:image:alt', content: 'Shiv Pratap, Backend Software Engineer' })
      meta({ name: 'twitter:image', content: image })
      return tags
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  return {
    // Sub-path the site is served from, e.g. /portfolio/ on GitHub Pages (see .env.production).
    base: env.VITE_BASE_PATH || '/',
    plugins: [react(), tailwindcss(), siteUrlTags(env.VITE_SITE_URL)],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
  }
})
