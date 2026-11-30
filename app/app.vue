<script setup lang="ts">
import landingConfig from '../landing.config.json';

const scopeId = landingConfig.scopeId || 'lp-root';
</script>

<template>
  <div :id="scopeId">
    <NuxtRouteAnnouncer />
    <NuxtPage />
  </div>
</template>

<style>
html {
  scroll-behavior: smooth;
}

[x-cloak] {
  display: none !important;
}
</style>
