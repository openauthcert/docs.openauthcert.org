<script setup lang="ts">
// Minimal layout wrapper: branded 404 + the shared footer. Deliberately does
// NOT carry the main site's legacy-docs redirect logic — that plumbing
// targets this portal and would redirect it to itself.
import DefaultTheme from 'vitepress/theme'
import { withBase } from 'vitepress'
import SiteFooter from './components/SiteFooter.vue'

const { Layout } = DefaultTheme
</script>

<template>
  <Layout>
    <!-- Branded 404: the default slot prerenders empty without JS. -->
    <template #not-found>
      <div class="oac-notfound">
        <p class="oac-notfound__code">404</p>
        <h1>This page is not in the documentation.</h1>
        <p>
          The address may have moved — everything worth finding is one click
          away:
        </p>
        <p class="oac-notfound__links">
          <a class="oac-btn" :href="withBase('/')">Documentation home</a>
          <a class="oac-btn secondary" href="https://openauthcert.org/registry">Browse the registry</a>
          <a class="oac-btn secondary" href="https://openauthcert.org/">openauthcert.org</a>
        </p>
      </div>
    </template>
    <template #layout-bottom>
      <SiteFooter />
    </template>
  </Layout>
</template>

<style scoped>
/* Unlike the main site, the portal has a persistent sidebar: keep the
   footer's content clear of it on wide screens. */
@media (min-width: 960px) {
  .oac-footer {
    padding-left: calc(var(--vp-sidebar-width) + 32px);
  }
}
/* The sticky "On this page" aside otherwise paints over the footer. */
.oac-footer {
  position: relative;
  z-index: 30;
}
.oac-notfound {
  max-width: 640px;
  margin: 0 auto;
  padding: 96px 24px 128px;
  text-align: center;
}
.oac-notfound__code {
  font-size: 0.9rem;
  font-weight: 700;
  letter-spacing: 0.2em;
  color: var(--vp-c-brand-1);
  margin: 0 0 0.5rem;
}
.oac-notfound h1 {
  font-size: 1.6rem;
  font-weight: 700;
  margin: 0 0 0.75rem;
}
.oac-notfound__links {
  display: flex;
  gap: 0.75rem;
  justify-content: center;
  flex-wrap: wrap;
  margin-top: 1.5rem;
}
</style>
