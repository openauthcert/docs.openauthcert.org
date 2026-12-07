import { defineConfig } from 'vitepress'
export default defineConfig({
 title: 'OpenAuthCert Docs', lang: 'en-US', base: '/',
 description: 'Open Authentication Certification Initiative documentation',
 transformPageData(pageData) {
   const path = pageData.relativePath.replace(/index\.md$/, '').replace(/\.md$/, '.html')
   pageData.frontmatter.head ??= []
   pageData.frontmatter.head.push(['link', { rel: 'canonical', href: 'https://docs.openauthcert.org/' + path }])
 },
 sitemap: { hostname: 'https://docs.openauthcert.org' },
 head: [['link', { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' }], ['meta', { name: 'theme-color', content: '#4F46E5' }]],
 themeConfig: {
    logo: '/favicon.svg',
    outline: { level: [2, 3] },
    sidebar: [
  { text: 'Contribute', items: [{ text: 'Contributor guide', link: '/contribute/' }] },
  {
    "text": "Technical documentation",
    "items": [
      {
        "text": "Overview",
        "link": "/docs/"
      },
      {
        "text": "FAQ",
        "link": "/docs/faq"
      },
      {
        "text": "Badge specification",
        "link": "/docs/spec"
      },
      {
        "text": "Review Criteria",
        "link": "/docs/review-criteria"
      },
      {
        "text": "Operations",
        "link": "/docs/operations"
      },
      {
        "text": "Governance",
        "link": "/docs/governance"
      },
      {
        "text": "Trust",
        "link": "/docs/trust"
      },
      {
        "text": "Badge Usage",
        "link": "/docs/badge-usage"
      }
    ]
  },
  {
    "text": "Governance",
    "items": [
      {
        "text": "Governance",
        "link": "/governance/GOVERNANCE"
      },
      {
        "text": "Independence Policy",
        "link": "/governance/INDEPENDENCE_POLICY"
      },
      {
        "text": "Conflict Of Interest",
        "link": "/governance/CONFLICT_OF_INTEREST"
      },
      {
        "text": "Advisory Board Charter",
        "link": "/governance/ADVISORY_BOARD_CHARTER"
      }
    ]
  },
  {
    "text": "Strategy",
    "items": [
      {
        "text": "Strategic Master Plan 2027",
        "link": "/strategy/STRATEGIC_MASTER_PLAN_2027"
      },
      {
        "text": "Ecosystem Roadmap",
        "link": "/strategy/ECOSYSTEM_ROADMAP"
      }
    ]
  },
  {
    "text": "Partnerships",
    "items": [
      {
        "text": "Overview",
        "link": "/partnerships/README"
      },
      {
        "text": "Partnership Charter",
        "link": "/partnerships/PARTNERSHIP_CHARTER"
      },
      {
        "text": "Partnership Framework",
        "link": "/partnerships/PARTNERSHIP_FRAMEWORK"
      },
      {
        "text": "Partner Code Of Conduct",
        "link": "/partnerships/PARTNER_CODE_OF_CONDUCT"
      },
      {
        "text": "Partnership Agreement",
        "link": "/partnerships/PARTNERSHIP_AGREEMENT"
      },
      {
        "text": "Partnership Prospectus",
        "link": "/partnerships/PARTNERSHIP_PROSPECTUS"
      },
      {
        "text": "Partners",
        "link": "/partnerships/PARTNERS"
      },
      { text: "Onboarding", link: "/partnerships/ONBOARDING" },
      { text: "Due diligence", link: "/partnerships/DUE_DILIGENCE" },
      { text: "Institutional engagement", link: "/partnerships/INSTITUTIONAL_ENGAGEMENT" }
    ]
  },
  {
    "text": "Sponsorship",
    "items": [
      {
        "text": "Sponsorship Policy",
        "link": "/sponsorship/SPONSORSHIP_POLICY"
      }
    ]
  },
  {
    "text": "Branding",
    "items": [
      {
        "text": "Brand Usage Guidelines",
        "link": "/branding/BRAND_USAGE_GUIDELINES"
      },
      {
        "text": "Badge Usage",
        "link": "/branding/BADGE_USAGE"
      }
    ]
  }
], nav: [{text:'Home',link:'https://openauthcert.org'},{text:'Documentation',link:'/'},{text:'Registry',link:'https://openauthcert.org/registry'}], search:{provider:'local'}, socialLinks:[{icon:'github',link:'https://github.com/openauthcert/docs.openauthcert.org'}] }
})
