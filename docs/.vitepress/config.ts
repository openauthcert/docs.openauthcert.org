import { defineConfig } from 'vitepress'
export default defineConfig({
 title: 'OpenAuthCert Docs', lang: 'en-US', base: '/',
 description: 'Open Authentication Certification Initiative documentation',
 sitemap: { hostname: 'https://docs.openauthcert.org' },
 themeConfig: { nav: [{text:'Home',link:'https://openauthcert.org'},{text:'Documentation',link:'/'},{text:'Registry',link:'https://openauthcert.org/registry'}], search:{provider:'local'}, socialLinks:[{icon:'github',link:'https://github.com/openauthcert/docs.openauthcert.org'}] }
})
