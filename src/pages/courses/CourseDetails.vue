<template>
  <div class="flex p-4 flex-col space-y-4">
    <div class="bg-cyan-200 p-4 rounded-md shadow-md">
      <h1 class="text-2xl font-semibold">{{ course?.name }}</h1>
      <p class="text-lg opacity-50 overflow-auto max-h-50">{{ course?.description }}</p>
    </div>

    <div class="flex flex-row space-x-4">
      <button
        class="bg-cyan-500 p-4 rounded-md shadow-md w-3xs text-white text-lg cursor-pointer"
        v-on:click="showUpdateCourseModal = true"
      >
        Edit
      </button>
      <button
        class="bg-red-500 p-4 rounded-md shadow-md w-3xs text-white text-lg cursor-pointer"
        v-on:click="showDeleteCourseModal = true"
      >
        Delete
      </button>
    </div>

    <div>
      <h1 class="text-2xl font-semibold">Enrolled Students:</h1>
      <ul>
        <li v-for="student in enrollment" :key="student.id">
          <div
            class="bg-cyan-200 m-2 p-4 rounded flex flex-row justify-between items-center shadow-md"
          >
            <div>
              <p class="font-semibold">{{ student.first_name }} {{ student.last_name }}</p>
              <p class="opacity-50">{{ student.email }}</p>
            </div>
            <button
              v-on:click="router.push(`/students/${student.id}`)"
              class="cursor-pointer border p-3 rounded-md bg-cyan-500 text-white"
            >
              Details
            </button>
          </div>
        </li>
      </ul>
    </div>
  </div>

  <ModalTemplate
    title="Update Student"
    :isOpen="showUpdateCourseModal"
    :onClose="() => (showUpdateCourseModal = false)"
    :onSubmit="updateCourse"
  >
    <FormInput label="Name" v-model="courseForm.name" placeholder="Fundamentals of Programming" />
    <FormInput
      label="Description"
      v-model="courseForm.description"
      placeholder="Learn loops and basic data structures"
      :textarea="true"
    />
  </ModalTemplate>
  <ModalTemplate
    :isOpen="showDeleteCourseModal"
    title="Delete Student"
    :onClose="() => (showDeleteCourseModal = false)"
    :onSubmit="deleteCourse"
  >
    <p>Are you sure you want to delete this student?</p>
  </ModalTemplate>
</template>

<script setup lang="ts">
import { api } from '@/api'
import FormInput from '@/components/FormInput.vue'
import ModalTemplate from '@/components/ModalTemplate.vue'
import type { Course } from '@/types/Course'
import type { Student } from '@/types/Student'
import { isAxiosError } from 'axios'
import { onMounted, reactive, ref, watch } from 'vue'
import { useRouter } from 'vue-router'

const props = defineProps({
  id: String,
})

const course = ref<Course | null>(null)

const courseForm = reactive({
  name: '',
  description: '',
})

onMounted(async () => {
  try {
    const response = await api.get(`/courses/${props.id}`)
    course.value = response.data.item
    courseForm.name = course.value?.name ?? ''
    courseForm.description = course.value?.description ?? ''
  } catch (error) {
    if (isAxiosError(error))
      console.error('Axios error fetching courses:', error.response?.data.message)
    else console.error('Error fetching courses:', error)
  }
})

const enrollment = ref<Student[]>([])
onMounted(async () => {
  try {
    const response = await api.get(`/enrollment/course/${props.id}`)
    enrollment.value = response.data.items
  } catch (error) {
    if (isAxiosError(error))
      console.error('Axios error fetching course:', error.response?.data.message)
    else console.error('Error fetching course:', error)
  }
})
watch(courseForm, (newVal) => {
  console.log('Child input changed:', newVal)
})
const showUpdateCourseModal = ref(false)
const updateCourse = async () => {
  const labels = Object.keys(courseForm) as (keyof typeof courseForm)[]
  const updates: Partial<typeof courseForm> = {}
  for (const label of labels) {
    if (courseForm[label] !== course.value![label]) {
      updates[label] = courseForm[label]
    }
  }
  try {
    const response = await api.patch(`/courses/${props.id}`, updates)
    console.log('Course updated:', response.data)
    course.value = response.data.item
    showUpdateCourseModal.value = false
  } catch (error) {
    if (isAxiosError(error))
      console.error('Axios error updating course:', error.response?.data.message)
    else console.error('Error updating course:', error)
  }
}

const showDeleteCourseModal = ref(false)
const deleteCourse = async () => {
  try {
    await api.delete(`/courses/${props.id}`)
    console.log('Course deleted')
    showDeleteCourseModal.value = false
  } catch (error) {
    if (isAxiosError(error))
      console.error('Axios error deleting course:', error.response?.data.message)
    else console.error('Error deleting course:', error)
  }
}

const router = useRouter()
</script>

<style scoped></style>
