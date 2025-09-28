<template>
  <h1 class="text-3xl font-bold mb-4 flex-1">Courses</h1>
  <div class="flex">
    <input
      class="flex-1 p-2 rounded-md border-1"
      placeholder="Search Courses..."
      v-model="searchQuery"
    />
    <button
      class="bg-cyan-500 text-white p-2 rounded-md ml-2 cursor-pointer"
      v-on:click="() => (showCreateCourseModal = true)"
    >
      Add Course
    </button>
  </div>

  <ul>
    <li v-for="course in filteredCourses" :key="course.id">
      <div class="bg-cyan-200 m-2 p-4 rounded flex flex-row justify-between items-center shadow-md">
        <div>
          <p class="font-semibold">{{ course.name }}</p>
          <p class="opacity-50 line-clamp-1 max-w-180">{{ course.description }}</p>
        </div>
        <button
          v-on:click="router.push(`/courses/${course.id}`)"
          class="cursor-pointer border p-3 rounded-md bg-cyan-500 text-white"
        >
          Details
        </button>
      </div>
    </li>
  </ul>

  <ModalTemplate
    title="Create Student"
    :isOpen="showCreateCourseModal"
    :onClose="() => (showCreateCourseModal = false)"
    :onSubmit="() => submitCourseForm()"
  >
    <FormInput label="Name" v-model="courseForm.name" placeholder="Fundamentals of Programming" />
    <FormInput
      label="Description"
      v-model="courseForm.description"
      placeholder="Learn loops and basic data structures"
      :textarea="true"
    />
  </ModalTemplate>
</template>

<script setup lang="ts">
import { api } from '@/api'
import FormInput from '@/components/FormInput.vue'
import ModalTemplate from '@/components/ModalTemplate.vue'
import type { Course } from '@/types/Course'
import { isAxiosError } from 'axios'
import { computed, onMounted, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'

const courses = ref<Course[]>([])

onMounted(async () => {
  try {
    const response = await api.get('/courses')
    courses.value = response.data.items
    console.log('test', courses.value)
  } catch (error) {
    if (isAxiosError(error))
      console.error('Axios error fetching courses:', error.response?.data.message)
    else console.error('Error fetching courses:', error)
  }
})

const showCreateCourseModal = ref(false)

const courseForm = reactive({
  name: '',
  description: '',
})

const submitCourseForm = async () => {
  try {
    const response = await api.post('/courses', courseForm)
    console.log('Course created:', response.data)
    courses.value.push(response.data.item)
    courseForm.name = ''
    courseForm.description = ''
  } catch (error) {
    if (isAxiosError(error))
      console.error('Axios error creating course:', error.response?.data.message)
    else console.error('Error creating course:', error)
  } finally {
    showCreateCourseModal.value = false
  }
}
const router = useRouter()
const searchQuery = ref('')
const filteredCourses = computed(() => {
  if (!searchQuery.value) return courses.value
  return courses.value.filter((course) =>
    course.name.toLowerCase().includes(searchQuery.value.toLowerCase()),
  )
})
</script>

<style scoped></style>
