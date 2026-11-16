
<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()
</script>

<template>
  <main class="not-found">
    <h1>404</h1>
    <p>The page you're looking for doesn't exist.</p>

    <button @click="router.push({ name: 'Catalog' })">
      Back to catalog
    </button>
  </main>
</template>

<style scoped>
.not-found {
  min-height: 60vh;
  display: grid;
  align-content: center;
  justify-items: center;
  gap: 1rem;
  text-align: center;
  padding: 2rem;
}

h1 {
  font-size: 4rem;
  margin: 0;
}

button {
  cursor: pointer;
  padding: 0.65rem 1rem;
}
</style>
