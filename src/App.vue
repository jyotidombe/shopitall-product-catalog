<script setup lang="ts">
import AppHeader from './components/AppHeader.vue'
</script>

<template>
  <div class="app-layout">
    <AppHeader />

    <main class="app-main">
      <div class="page-container">
        <RouterView />
      </div>
    </main>

    <AppFooter />
  </div>
</template>
