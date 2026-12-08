import { defineConfig } from 'vitepress'

const SITE_URL = 'https://docs.openauthcert.org'

export default defineConfig({
  title: 'OpenAuthCert Docs',
  lang: 'en-US',
  base: '/',
  description: 'OpenAuthCert Initiative documentation',
  // Extensionless URLs, matching the canonicals the main site declares for
  // this portal and the redirect targets it sends here.
  cleanUrls: true,
  transformPageData(pageData) {
    const path = pageData.relativePath
      .replace(/index\.md$/, '')
      .replace(/\.md$/, '')
    pageData.frontmatter.head ??= []
    pageData.frontmatter.head.push([
      'link',
      { rel: 'canonical', href: `${SITE_URL}/${path}` },
    ])
    pageData.frontmatter.head.push([
      'meta',
      { property: 'og:url', content: `${SITE_URL}/${path}` },
    ])
    if (pageData.title) {
      pageData.frontmatter.head.push([
        'meta',
        { property: 'og:title', content: pageData.title },
      ])
    }
    if (pageData.description) {
      pageData.frontmatter.head.push([
        'meta',
        { property: 'og:description', content: pageData.description },
      ])
    }
  },
  sitemap: { hostname: SITE_URL },
  head: [
    ['link', { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' }],
    ['link', { rel: 'icon', href: '/favicon.ico', sizes: '32x32' }],
    ['link', { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' }],
    ['link', { rel: 'manifest', href: '/site.webmanifest' }],
    ['meta', { name: 'theme-color', content: '#4F46E5' }],
    ['meta', { property: 'og:site_name', content: 'OpenAuthCert Docs' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:image', content: `${SITE_URL}/og-image.png` }],
    ['meta', { property: 'og:image:width', content: '1200' }],
    ['meta', { property: 'og:image:height', content: '630' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:image', content: `${SITE_URL}/og-image.png` }],
  ],
  themeConfig: {
    logo: '/favicon.svg',
    outline: { level: [2, 3] },
    lightModeSwitchTitle: 'Switch to light theme',
    darkModeSwitchTitle: 'Switch to dark theme',
    sidebar: [
      {
        text: 'Certification',
        collapsed: false,
        items: [
          { text: 'Overview', link: '/docs/' },
          { text: 'Badge specification', link: '/docs/spec' },
          { text: 'Review criteria', link: '/docs/review-criteria' },
          { text: 'Maintainer operations', link: '/docs/operations' },
          { text: 'Badge usage policy', link: '/docs/badge-usage' },
          { text: 'Apply for certification \u2197', link: 'https://openauthcert.org/apply' },
          { text: 'FAQ', link: '/docs/faq' },
        ],
      },
      {
        text: 'Governance & trust',
        collapsed: false,
        items: [
          { text: 'Certification governance', link: '/docs/governance' },
          { text: 'Trust model', link: '/docs/trust' },
          { text: 'Organizational governance', link: '/governance/GOVERNANCE' },
          { text: 'Independence policy', link: '/governance/INDEPENDENCE_POLICY' },
          { text: 'Conflict of interest', link: '/governance/CONFLICT_OF_INTEREST' },
          { text: 'Advisory board charter', link: '/governance/ADVISORY_BOARD_CHARTER' },
          { text: 'Sponsorship policy', link: '/sponsorship/SPONSORSHIP_POLICY' },
        ],
      },
      {
        text: 'Strategy',
        collapsed: true,
        items: [
          { text: 'Strategic master plan 2027', link: '/strategy/STRATEGIC_MASTER_PLAN_2027' },
          { text: 'Ecosystem roadmap', link: '/strategy/ECOSYSTEM_ROADMAP' },
          { text: 'Interoperability lab (proposed)', link: '/strategy/INTEROPERABILITY_LAB' },
          { text: 'Open Authentication Pledge (proposed)', link: '/strategy/OPEN_AUTHENTICATION_PLEDGE' },
          { text: 'Transparency report methodology (proposed)', link: '/strategy/TRANSPARENCY_REPORT_METHOD' },
        ],
      },
      {
        text: 'Partnerships',
        collapsed: true,
        items: [
          { text: 'Overview', link: '/partnerships/README' },
          { text: 'Partnership charter', link: '/partnerships/PARTNERSHIP_CHARTER' },
          { text: 'Partnership framework', link: '/partnerships/PARTNERSHIP_FRAMEWORK' },
          { text: 'Partner code of conduct', link: '/partnerships/PARTNER_CODE_OF_CONDUCT' },
          { text: 'Partnership agreement (draft)', link: '/partnerships/PARTNERSHIP_AGREEMENT' },
          { text: 'Partnership prospectus', link: '/partnerships/PARTNERSHIP_PROSPECTUS' },
          { text: 'Confirmed partners', link: '/partnerships/PARTNERS' },
          { text: 'Onboarding', link: '/partnerships/ONBOARDING' },
          { text: 'Due diligence', link: '/partnerships/DUE_DILIGENCE' },
          { text: 'Institutional engagement', link: '/partnerships/INSTITUTIONAL_ENGAGEMENT' },
        ],
      },
      {
        text: 'Branding',
        collapsed: true,
        items: [
          { text: 'Brand usage guidelines', link: '/branding/BRAND_USAGE_GUIDELINES' },
          { text: 'Badge usage guidance', link: '/branding/BADGE_USAGE' },
        ],
      },
      {
        text: 'Contribute',
        collapsed: true,
        items: [{ text: 'Contributor guide', link: '/contribute/' }],
      },
    ],
    nav: [
      { text: 'Home', link: 'https://openauthcert.org' },
      { text: 'Documentation', link: '/' },
      { text: 'Contribute', link: '/contribute/' },
      { text: 'Registry', link: 'https://openauthcert.org/registry' },
    ],
    search: { provider: 'local' },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/openauthcert/docs.openauthcert.org' },
    ],
  },
})
