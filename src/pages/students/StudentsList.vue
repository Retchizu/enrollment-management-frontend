<script setup lang="ts">
import { api } from '@/api'
import FormInput from '@/components/FormInput.vue'
import type { Student } from '@/types/Student'
import { isAxiosError } from 'axios'
import { computed, onMounted, reactive, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import ModalTemplate from '@/components/ModalTemplate.vue'

const students = ref<Student[]>([])
const showCreateStudentModal = ref(false)

// student form
const studentForm = reactive({
  first_name: '',
  last_name: '',
  email: '',
  address: '',
})

watch(studentForm, (newVal) => {
  console.log('Child input changed:', newVal)
})
onMounted(async () => {
  try {
    const response = await api.get('/students')
    students.value = response.data.items
    console.log('test', students.value)
  } catch (error) {
    if (isAxiosError(error))
      console.error('Axios error fetching students:', error.response?.data.message)
    else console.error('Error fetching students:', error)
  }
})

const submitStudentForm = async () => {
  try {
    const response = await api.post('/students', studentForm)
    console.log('Student created:', response.data)
    students.value.push(response.data.item)
    studentForm.first_name = ''
    studentForm.last_name = ''
    studentForm.email = ''
    studentForm.address = ''
    showCreateStudentModal.value = false
  } catch (error) {
    if (isAxiosError(error))
      console.error('Axios error creating student:', error.response?.data.message)
    else console.error('Error creating student:', error)
  }
}

const router = useRouter()
// search
const searchQuery = ref('')
const filteredStudents = computed(() => {
  if (!searchQuery.value) return students.value

  const fullName = (student: Student) => `${student.first_name} ${student.last_name}`
  return students.value.filter((student) =>
    fullName(student).toLowerCase().includes(searchQuery.value.toLowerCase()),
  )
})
</script>

<template>
  <h1 class="text-3xl font-bold mb-4 flex-1">Students</h1>
  <div class="flex">
    <input
      class="flex-1 p-2 rounded-md border-1"
      placeholder="Search Students..."
      v-model="searchQuery"
    />
    <button
      class="bg-cyan-500 text-white p-2 rounded-md ml-2 cursor-pointer"
      v-on:click="showCreateStudentModal = true"
    >
      Add Student
    </button>
  </div>

  <ul>
    <li v-for="student in filteredStudents" :key="student.id">
      <div class="bg-cyan-200 m-2 p-4 rounded flex flex-row justify-between items-center shadow-md">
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

  <ModalTemplate
    title="Create Student"
    :isOpen="showCreateStudentModal"
    :onClose="() => (showCreateStudentModal = false)"
    :onSubmit="() => submitStudentForm()"
  >
    <FormInput label="First Name" v-model="studentForm.first_name" placeholder="John" />
    <FormInput label="Last Name" v-model="studentForm.last_name" placeholder="Doe" />
    <FormInput label="Email" v-model="studentForm.email" placeholder="johndoe@example.com" />
    <FormInput label="Address" v-model="studentForm.address" placeholder="123Street" />
  </ModalTemplate>
</template>

<style scoped></style>
