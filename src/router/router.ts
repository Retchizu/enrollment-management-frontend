import CourseDetails from '@/pages/courses/CourseDetails.vue'
import CoursesList from '@/pages/courses/CoursesList.vue'
import HomePage from '@/pages/HomePage.vue'
import EnrollStudent from '@/pages/students/EnrollStudent.vue'
import StudentDetails from '@/pages/students/StudentDetails.vue'
import StudentsList from '@/pages/students/StudentsList.vue'
import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/students', component: StudentsList },
  { path: '/', component: HomePage },
  { path: '/students/:id', component: StudentDetails, props: true },
  { path: '/students/:id/enroll', component: EnrollStudent, props: true },
  { path: '/courses', component: CoursesList },
  { path: '/courses/:id', component: CourseDetails, props: true },
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
})
