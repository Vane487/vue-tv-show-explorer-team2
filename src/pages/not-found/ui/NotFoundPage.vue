<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <section class="not-found">
    <p class="not-found__code">404</p>
    <h1 class="not-found__title">Сторінку не знайдено</h1>
    <RouterLink class="not-found__link" to="/">Повернутися на головну</RouterLink>
  </section>
</template>

<style scoped lang="scss">
.not-found {
  display: grid;
  justify-items: center;
  gap: 16px;
  padding: 80px 24px;
  text-align: center;
}

.not-found__code {
  margin: 0;
  color: #6750c9;
  font-size: 5rem;
  font-weight: 800;
  line-height: 1;
}

.not-found__title {
  margin: 0;
}

.not-found__link {
  color: #4f39a7;
  font-weight: 700;
}
</style>
