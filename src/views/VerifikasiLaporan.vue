<template>
  <div class="admin-wrapper">
    <!-- SIDEBAR -->
    <aside class="sidebar">
      <h2 class="logo">Admin<span>Panel.</span></h2>

    <nav class="menu">
      <router-link
        to="/admin/verifikasi"
        class="menu-item"
        active-class="active"
      >
        Verifikasi Laporan
      </router-link>

      <router-link
        to="/admin/users"
        class="menu-item"
        active-class="active"
      >
        Manajemen User
      </router-link>

      <router-link
        to="/admin/dinas"
        class="menu-item"
        active-class="active"
      >
        Data Dinas
      </router-link>
    </nav>



      <div class="logout">Log Out</div>
    </aside>

    <!-- MAIN -->
    <main class="main">
      <!-- TOPBAR -->
      <header class="topbar">
        <h3>Verifikasi Laporan Masuk</h3>
        <div class="profile">
          <span>Super Admin</span>
          <div class="avatar">A</div>
        </div>
      </header>

      <!-- STAT CARDS -->
      <section class="stats">
        <div class="card">
          <p>Perlu Verifikasi</p>
          <h2>45</h2>
          <span class="orange">Laporan Baru</span>
        </div>

        <div class="card">
          <p>Diteruskan ke Dinas</p>
          <h2>120</h2>
          <span class="green">Sedang Proses</span>
        </div>

        <div class="card">
          <p>Total Selesai</p>
          <h2>892</h2>
        </div>
      </section>

      <!-- TABLE -->
      <section class="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>INFO PELAPOR</th>
              <th>LOKASI & BUKTI</th>
              <th>KATEGORI</th>
              <th>AKSI DISPOSISI</th>
            </tr>
          </thead>

          <tbody>
            <tr
              v-for="laporan in laporanMasuk"
              :key="laporan.id"
              @click="goToDetail(laporan.id)"
              style="cursor:pointer"
            >
              <td>
                <strong>{{ laporan.nama }}</strong><br />
                <small>{{ laporan.email }}</small>
              </td>

              <td>
                <strong>{{ laporan.lokasi }}</strong><br />
                <!-- GANTI a -> span BIAR TIDAK BATALIN CLICK -->
                <span style="color:#2979ff; cursor:pointer">
                  Lihat Foto
                </span>
              </td>

              <td>
                <span class="badge" :class="laporan.kategoriClass">
                  {{ laporan.kategori }}
                </span>
              </td>

              <td class="aksi">
                <button class="btn-primary" @click.stop>
                  Teruskan
                </button>
                <button class="btn-danger" @click.stop>
                  ✕
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </section>
    </main>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const laporanMasuk = [
  {
    id: 'LP-2025-889',
    nama: 'Budi Santoso',
    email: 'budi@gmail.com',
    lokasi: 'Jl. Sudirman No. 45',
    kategori: 'Infrastruktur',
    kategoriClass: 'infra'
  },
  {
    id: 'LP-2025-890',
    nama: 'Siti Aminah',
    email: 'siti@yahoo.com',
    lokasi: 'Simpang Tabek Gadang',
    kategori: 'Lalu Lintas',
    kategoriClass: 'lalin'
  }
]

const goToDetail = (id) => {
  console.log('PINDAH KE DETAIL:', id)
  router.push({
    name: 'DetailLaporan',
    params: { id }
  })
}
</script>

<style scoped>
/* ⛔ SEMUA STYLE TETAP, TIDAK DIUBAH ⛔ */

.admin-wrapper {
  display: flex;
  min-height: 100vh;
  background: #f5f7fa;
}

/* SIDEBAR */
.sidebar {
  width: 260px;
  background: #2c4654;
  color: #fff;
  padding: 20px;
  display: flex;
  flex-direction: column;
}

.logo {
  margin-bottom: 40px;
}
.logo span {
  color: #6dd6c3;
}

.menu {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.menu-item {
  display: block;
  padding: 12px 16px;
  text-decoration: none;
  color: #6dd6c3;
  border-radius: 6px;
  font-weight: 500;
  transition: all 0.2s ease;
}

.menu-item:hover {
  background: #f3f4f6;
}

.menu-item.active {
  background: #2f4754;
  color: #ffffff;
}

.menu-item.active {
  background: #355f6f;
  color: #6dd6c3;
}

.logout {
  margin-top: auto;
  color: #ff6b6b;
  cursor: pointer;
}

/* MAIN */
.main {
  flex: 1;
  padding: 30px;
}

/* TOPBAR */
.topbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
}
.profile {
  display: flex;
  align-items: center;
  gap: 10px;
}
.avatar {
  width: 35px;
  height: 35px;
  background: #cfd8dc;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* STATS */
.stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-bottom: 30px;
}
.card {
  background: #fff;
  padding: 20px;
  border-radius: 12px;
}
.orange {
  color: #ff8c42;
}
.green {
  color: #2ecc71;
}

/* TABLE */
.table-wrapper {
  background: #fff;
  border-radius: 12px;
  padding: 20px;
}
table {
  width: 100%;
  border-collapse: collapse;
}
th {
  text-align: left;
  color: #8a9aa9;
  padding-bottom: 10px;
}
td {
  padding: 15px 0;
  border-top: 1px solid #eee;
}
.badge {
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 12px;
}
.badge.infra {
  background: #fff3e0;
  color: #ff8c42;
}
.badge.lalin {
  background: #e3f2fd;
  color: #2979ff;
}
.aksi {
  display: flex;
  gap: 10px;
}
.btn-primary {
  background: #2c4654;
  color: #fff;
  border: none;
  padding: 8px 14px;
  border-radius: 6px;
  cursor: pointer;
}
.btn-danger {
  background: #ffecec;
  border: none;
  color: #ff4d4f;
  padding: 8px 12px;
  border-radius: 6px;
  cursor: pointer;
}
</style>
