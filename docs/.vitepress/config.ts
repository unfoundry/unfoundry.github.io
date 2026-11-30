import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'UnFoundry',
  description: 'Simple & Open Source Innovation. A foundry of creative solutions for the unfound.',
  base: '/',
  cleanUrls: true,
  head: [
    ['link', { rel: 'icon', type: 'image/png', href: '/favicon.png' }],
    ['meta', { name: 'theme-color', content: '#090a0f' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    ['link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap' }]
  ],
  themeConfig: {
    logo: { src: '/logo.svg', alt: 'UnFoundry Logo' },
    siteTitle: 'UnFoundry',
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Products', link: '/products' },
      { text: 'About', link: '/about' },
      { text: 'Privacy', link: '/privacy' }
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/unfoundry' },
      { icon: 'linkedin', link: 'https://www.linkedin.com/company/unfoundry/' }
    ],
    footer: {
      message: 'Simple · Open Source · Innovation',
      copyright: 'Copyright © 2026 UnFoundry. Powered by VitePress.'
    }
  }
})
