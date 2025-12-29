<template>
  <div class="admin-wrapper">
    <!-- SIDEBAR -->
    <aside class="sidebar">
      <h2 class="logo">Admin<span>Panel.</span></h2>
    </aside>

    <!-- MAIN -->
    <main class="main">
      <p class="breadcrumb">
        Verifikasi Laporan > <strong>#{{ id }}</strong>
      </p>

      <h1>Detail Laporan Masuk</h1>

      <div class="content">
        <!-- FOTO -->
        <div class="photo">
          <div class="photo-placeholder">
            [Foto Kerusakan Jalan Besar]
          </div>
        </div>

        <!-- INFO -->
        <div class="info">
          <span class="status">PERLU VERIFIKASI</span>

          <h3>Pelapor</h3>
          <p><strong>Budi Santoso</strong></p>
          <small>Masyarakat Umum • 0812-3456-7890</small>

          <h3>Deskripsi Keluhan</h3>
          <p class="desc">
            "Ada lubang sedalam 20cm di tengah jalan Sudirman,
            sangat berbahaya bagi motor saat malam hari karena gelap."
          </p>

          <h3>Disposisi ke Dinas</h3>
          <select>
            <option>Dinas Pekerjaan Umum (PU)</option>
            <option>Dinas Perhubungan</option>
          </select>

          <button class="btn-primary">
            VERIFIKASI & TERUSKAN
          </button>

          <button class="btn-danger">
            TOLAK LAPORAN (SPAM)
          </button>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()
const id = route.params.id
</script>

<style scoped>
.admin-wrapper {
  display: flex;
  min-height: 100vh;
  background: #f5f7fa;
}

.sidebar {
  width: 260px;
  background: #2c4654;
  padding: 20px;
  color: #fff;
}

.logo span {
  color: #6dd6c3;
}

.main {
  flex: 1;
  padding: 40px;
}

.breadcrumb {
  color: #8a9aa9;
  margin-bottom: 10px;
}

.content {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 30px;
  margin-top: 30px;
}

.photo-placeholder {
  background: #d7dee5;
  height: 360px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #6b7c93;
}

.info {
  background: #fff;
  padding: 25px;
  border-radius: 16px;
}

.status {
  background: #fff3e0;
  color: #ff8c42;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 12px;
}

.desc {
  color: #4a5568;
  margin: 10px 0 20px;
}

select {
  width: 100%;
  padding: 10px;
  border-radius: 8px;
  border: 1px solid #cbd5e0;
  margin-bottom: 20px;
}

.btn-primary {
  width: 100%;
  background: #4f9a8a;
  color: #fff;
  border: none;
  padding: 12px;
  border-radius: 10px;
  margin-bottom: 10px;
  cursor: pointer;
}

.btn-danger {
  width: 100%;
  background: transparent;
  color: #ff4d4f;
  border: 1px solid #ff4d4f;
  padding: 12px;
  border-radius: 10px;
  cursor: pointer;
}
</style>
