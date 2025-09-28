<template>
  <div v-if="props.isOpen" class="fixed inset-0 bg-black/50 flex items-center justify-center">
    <!-- Modal Content -->
    <div class="bg-white p-6 rounded-lg shadow-lg w-96 relative">
      <!-- Close Button -->
      <button
        v-on:click="onClose"
        class="absolute top-2 right-2 text-gray-500 hover:text-gray-800 cursor-pointer"
      >
        ✕
      </button>

      <h2 class="text-xl font-bold mb-4">{{ props.title }}</h2>
      <slot />

      <div class="mt-4 flex justify-end space-x-2">
        <button
          v-on:click="props.onClose"
          class="px-4 py-2 bg-green-600 text-white rounded cursor-pointer"
        >
          Close
        </button>
        <button
          v-if="onSubmit !== undefined"
          v-on:click="props.onSubmit"
          class="px-4 py-2 bg-green-600 text-white rounded cursor-pointer"
        >
          Confirm
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  title: string
  isOpen: boolean
  onClose: () => void
  onSubmit?: () => void
}>()
</script>
<style scoped></style>
