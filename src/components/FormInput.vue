<template>
  <div>
    <p class="mb-2">{{ props.label }}</p>
    <input
      v-if="textarea === undefined || textarea === false"
      v-model="model"
      class="w-full p-2 border rounded mb-4"
      :placeholder="placeholder"
    />
    <textarea
      v-else
      v-model="model"
      rows="4"
      class="w-full p-2 border rounded mb-4"
      :placeholder="placeholder"
    ></textarea>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  label: string
  placeholder: string
  textarea?: boolean
}>()
const model = defineModel('modelValue', {
  type: String,
  required: true,
})
</script>

<style scoped></style>
