<template>
  <div class="flex p-4 flex-col space-y-4">
    <div class="bg-cyan-200 p-4 rounded-md shadow-md">
      <h1 class="text-2xl font-semibold">{{ student?.first_name }} {{ student?.last_name }}</h1>
      <p class="text-lg opacity-50">{{ student?.email }}</p>
      <p class="text-lg opacity-50">{{ student?.address }}</p>
    </div>

    <div class="flex flex-row space-x-4">
      <button
        class="bg-cyan-500 p-4 rounded-md shadow-md w-3xs text-white text-lg cursor-pointer"
        v-on:click="showUpdateStudentModal = true"
      >
        Edit
      </button>

      <button
        class="bg-red-500 p-4 rounded-md shadow-md w-3xs text-white text-lg cursor-pointer"
        v-on:click="showDeleteStudentModal = true"
      >
        Delete
      </button>
    </div>

    <div class="flex mt-4 flex-col space-y-2">
      <h1 class="text-2xl font-semibold">Enrolled Courses:</h1>
      <div class="flex flex-row space-x-4">
        <button
          class="bg-cyan-500 p-4 rounded-md shadow-md w-3xs text-white text-lg cursor-pointer"
          v-on:click="router.push(`/students/${student?.id}/enroll`)"
        >
          Enroll
        </button>
      </div>
      <ul>
        <li v-for="course in enrollment" :key="course.id" class="text-lg">
          <div
            class="bg-cyan-200 m-2 p-4 rounded flex flex-row justify-between items-center shadow-md"
          >
            <div>
              <p class="font-semibold">{{ course.name }}</p>
              <p class="opacity-50 line-clamp-1 max-w-180">{{ course.description }}</p>
            </div>
            <div class="flex flex-row space-x-2">
              <button
                class="cursor-pointer border p-3 rounded-md bg-red-500 text-white"
                v-on:click="
                  () => {
                    selectedCourseId = course.id
                    showDropCourseModal = true
                  }
                "
              >
                Drop
              </button>
              <button
                v-on:click="router.push(`/courses/${course.id}`)"
                class="cursor-pointer border p-3 rounded-md bg-cyan-500 text-white"
              >
                Details
              </button>
            </div>
          </div>
        </li>
      </ul>
    </div>
  </div>

  <ModalTemplate
    title="Update Student"
    :isOpen="showUpdateStudentModal"
    :onClose="() => (showUpdateStudentModal = false)"
    :onSubmit="updateStudent"
  >
    <FormInput label="First Name" placeholder="Enter first name" v-model="studentForm.first_name" />
    <FormInput label="Last Name" placeholder="Enter last name" v-model="studentForm.last_name" />
    <FormInput label="Email" placeholder="Enter email" v-model="studentForm.email" />
    <FormInput label="Address" placeholder="Enter address" v-model="studentForm.address" />
  </ModalTemplate>

  <ModalTemplate
    :isOpen="showDeleteStudentModal"
    title="Delete Student"
    :onClose="() => (showDeleteStudentModal = false)"
    :onSubmit="deleteStudent"
  >
    <p>Are you sure you want to delete this student?</p>
  </ModalTemplate>

  <ModalTemplate
    title="Drop Course"
    :isOpen="showDropCourseModal"
    :onClose="() => (showDropCourseModal = false)"
    :onSubmit="() => dropCourse(selectedCourseId!)"
  >
    <p>Are you sure you want to drop this course?</p>
  </ModalTemplate>
</template>

<script setup lang="ts">
import { api } from '@/api'
import FormInput from '@/components/FormInput.vue'
import ModalTemplate from '@/components/ModalTemplate.vue'
import { router } from '@/router/router'
import type { Course } from '@/types/Course'
import type { Student } from '@/types/Student'
import { isAxiosError } from 'axios'
import { onMounted, reactive, ref, watch } from 'vue'

const props = defineProps({
  id: String,
})

const student = ref<Student | null>(null)
const studentForm = reactive({
  first_name: '',
  last_name: '',
  email: '',
  address: '',
})

onMounted(async () => {
  try {
    const response = await api.get(`/students/${props.id}`)
    student.value = response.data.item
    studentForm.first_name = student.value?.first_name ?? ''
    studentForm.last_name = student.value?.last_name ?? ''
    studentForm.email = student.value?.email ?? ''
    studentForm.address = student.value?.address ?? ''
  } catch (error) {
    if (isAxiosError(error))
      console.error('Axios error fetching student:', error.response?.data.message)
    else console.error('Error fetching student:', error)
  }
})

const enrollment = ref<Course[]>([])
onMounted(async () => {
  try {
    const response = await api.get(`/enrollment/student/${props.id}`)
    enrollment.value = response.data.items
  } catch (error) {
    if (isAxiosError(error))
      console.error('Axios error fetching enrollment:', error.response?.data.message)
    else console.error('Error fetching enrollment:', error)
  }
})

const showUpdateStudentModal = ref(false)
const updateStudent = async () => {
  const labels = Object.keys(studentForm) as (keyof typeof studentForm)[]
  const updates: Partial<typeof studentForm> = {}
  for (const label of labels) {
    if (studentForm[label] !== student.value![label]) {
      updates[label] = studentForm[label]
    }
  }
  try {
    const response = await api.patch(`/students/${props.id}`, updates)
    console.log('Student updated:', response.data)
    student.value = response.data.item
    showUpdateStudentModal.value = false
  } catch (error) {
    if (isAxiosError(error))
      console.error('Axios error updating student:', error.response?.data.message)
    else console.error('Error updating student:', error)
  }
}

const showDeleteStudentModal = ref(false)
const deleteStudent = async () => {
  try {
    await api.delete(`/students/${props.id}`)
    router.push('/students')
  } catch (error) {
    if (isAxiosError(error))
      console.error('Axios error deleting student:', error.response?.data.message)
    else console.error('Error deleting student:', error)
  }
}

const selectedCourseId = ref<number | null>(null)
const showDropCourseModal = ref(false)
const dropCourse = async (courseId: number) => {
  console.log(courseId, 'lol')
  try {
    const response = await api.delete(`/enrollment/${selectedCourseId.value!}`)
    console.log('Course dropped:', response.data)
    enrollment.value = enrollment.value.filter((course) => course.id !== Number(courseId))
    showDropCourseModal.value = false
  } catch (error) {
    if (isAxiosError(error))
      console.error('Axios error dropping course:', error.response?.data.message)
    else console.error('Error dropping course:', error)
  } finally {
    selectedCourseId.value = null
  }
}

watch(selectedCourseId, (newVal) => {
  console.log('Child input changed:', newVal)
})
</script>

<style scoped></style>
