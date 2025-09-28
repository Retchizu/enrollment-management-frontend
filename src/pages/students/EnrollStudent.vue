<template>
  <div>
    <h1 class="text-2xl font-bold mb-4">Available Courses</h1>
    <div class="flex mt-4 flex-col space-y-2">
      <ul>
        <li v-for="course in availableCourses" :key="course.id" class="text-lg opacity-75">
          <div
            class="bg-cyan-200 m-2 p-4 rounded flex flex-row justify-between items-center shadow-md"
          >
            <div>
              <p class="font-semibold">{{ course.name }}</p>
              <p class="opacity-50 line-clamp-1 max-w-180">{{ course.description }}</p>
            </div>
            <button
              v-on:click="async () => await enrollStudent(course.id)"
              class="cursor-pointer border p-3 rounded-md bg-cyan-500 text-white"
            >
              Enroll
            </button>
          </div>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { api } from '@/api'
import type { Course } from '@/types/Course'
import { isAxiosError } from 'axios'
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'

const props = defineProps<{
  id: string
}>()

const router = useRouter()
const availableCourses = ref<Course[]>([])

console.log(props.id)

onMounted(async () => {
  try {
    const response = await api.get(`/enrollment/available/${props.id}`)
    availableCourses.value = response.data.items
  } catch (error) {
    if (isAxiosError(error))
      console.error('Axios error fetching courses:', error.response?.data.message)
    else console.error('Error fetching courses:', error)
  }
})

const enrollStudent = async (courseId: number) => {
  try {
    const response = await api.post('/enrollment', {
      student_id: props.id,
      course_id: courseId,
    })
    console.log('Student enrolled:', response.data)
    availableCourses.value = availableCourses.value.filter((course) => course.id !== courseId)
    router.push(`/students/${props.id}`)
  } catch (error) {
    if (isAxiosError(error))
      console.error('Axios error enrolling student:', error.response?.data.message)
    else console.error('Error enrolling student:', error)
  }
}
</script>

<style scoped></style>
