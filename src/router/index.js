import { createRouter, createWebHistory } from 'vue-router'

import Login from '../views/Login.vue'
import VerifikasiLaporan from '../views/VerifikasiLaporan.vue'
import DetailLaporan from '../views/DetailLaporan.vue'
import ManajemenUser from '../views/ManajemenUser.vue'
import DataDinas from '../views/DataDinas.vue'

const routes = [
  {
    path: '/',
    name: 'Login',
    component: Login
  },
  {
    path: '/admin/verifikasi',
    name: 'VerifikasiLaporan',
    component: VerifikasiLaporan
  },
  {
    path: '/admin/verifikasi/:id',
    name: 'DetailLaporan',
    component: DetailLaporan,
    props: true
  },
  {
    path: '/admin/users',
    name: 'ManajemenUser',
    component: ManajemenUser
  },
  {
    path: '/admin/dinas',
    name: 'DataDinas',
    component: DataDinas
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
