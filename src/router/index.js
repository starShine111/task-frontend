import { createRouter, createWebHistory } from 'vue-router'
import TaskView from "@/views/TaskLayout.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path:'/',
      name:'taskHome',
      component:TaskView,
    }
  ],
})

export default router
