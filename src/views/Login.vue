<template>
  <div class="login-container">
    <!-- KIRI -->
    <div class="left">
      <h1><span>Portal</span>Admin.</h1>
      <p>Sistem Manajemen Laporan Infrastruktur Kota Pekanbaru</p>
      <div class="line"></div>
    </div>

    <!-- KANAN -->
    <div class="right">
      <h2>Masuk ke Dashboard</h2>
      <p class="subtitle">Silahkan masuk menggunakan ID.</p>

      <div class="form-group">
        <label>ID ADMIN</label>
        <!-- ✅ GANTI id → idAdmin -->
        <input
          type="text"
          placeholder="1980xxxx xxxx xxxx"
          v-model="idAdmin"
        />
      </div>

      <div class="form-group">
        <label>KATA SANDI</label>
        <input type="password" v-model="password" />
      </div>

      <button @click="login">LOGIN</button>

      <small>Lupa akses? Hubungi IT Support.</small>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const idAdmin = ref('')
const password = ref('')

const login = () => {
  router.push('/admin/verifikasi')
}
</script>


<style scoped>
.login-container {
  display: flex;
  height: 100vh;
  font-family: Arial, sans-serif;
}

/* KIRI */
.left {
  width: 50%;
  background: #2f4754;
  color: white;
  padding: 80px;
}

.left h1 {
  font-size: 48px;
}

.left span {
  color: #5fd3c7;
}

.left p {
  margin-top: 10px;
  opacity: 0.8;
}

.line {
  width: 60px;
  height: 3px;
  background: #5fd3c7;
  margin-top: 20px;
}

/* KANAN */
.right {
  width: 50%;
  padding: 80px;
}

.subtitle {
  color: #6b7280;
  margin-bottom: 40px;
}

.form-group {
  margin-bottom: 20px;
}

label {
  font-size: 12px;
  font-weight: bold;
}

input {
  width: 100%;
  padding: 12px;
  margin-top: 6px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
}

button {
  width: 100%;
  margin-top: 30px;
  padding: 14px;
  background: #2f4754;
  color: white;
  border: none;
  border-radius: 6px;
  font-weight: bold;
  cursor: pointer;
}

small {
  display: block;
  margin-top: 20px;
  color: #6b7280;
  text-align: center;
}
</style>
