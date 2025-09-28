<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <!-- Header -->
    <header class="flex items-center justify-between p-6 bg-cyan-500 text-white">
      <h1 class="text-xl font-bold">Enrollment Manager</h1>
      <nav class="space-x-4">
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/students">Students</RouterLink>
        <RouterLink to="/courses">Courses</RouterLink>
      </nav>
    </header>

    <main class="flex-1 p-4">
      <RouterView />
    </main>

    <footer class="p-4 bg-gray-100 text-center text-sm text-gray-600">
      © 2025 Enrollment Manager
    </footer>
  </div>
</template>

<style scoped>
/* optional extra styling */
</style>
