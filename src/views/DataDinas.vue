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
    </aside>

    <!-- MAIN -->
    <main class="main">
      <!-- TOPBAR -->
      <header class="topbar">
        <h3>Data Dinas & Instansi Terkait</h3>
        <div class="avatar">A</div>
      </header>

      <button class="btn-add">+ Tambah Dinas</button>

      <section class="cards">
        <div
          class="card"
          v-for="(dinas, index) in dataDinas"
          :key="index"
        >
          <div class="icon" :style="{ background: dinas.color }"></div>

          <h4>{{ dinas.nama }}</h4>
          <p>{{ dinas.deskripsi }}</p>

          <div class="footer">
            <span>{{ dinas.petugas }} Petugas Aktif</span>
            <a href="#">Edit</a>
          </div>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup>
const dataDinas = [
  {
    nama: 'Dinas Pekerjaan Umum',
    deskripsi: 'Jalan rusak, jembatan, drainase, dan infrastruktur',
    petugas: 25,
    color: '#4c7cff'
  },
  {
    nama: 'Dinas LHK (Kebersihan)',
    deskripsi: 'Tumpukan sampah, pohon tumbang, taman kota',
    petugas: 42,
    color: '#4caf50'
  },
  {
    nama: 'Dinas Perhubungan',
    deskripsi: 'Lampu jalan (PJU), rambu lalu lintas, parkir liar',
    petugas: 18,
    color: '#ff9800'
  },
  {
    nama: 'Satpol PP',
    deskripsi: 'Gangguan ketertiban umum, pedagang kaki lima',
    petugas: 30,
    color: '#9e9e9e'
  }
]
</script>

<style scoped>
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
}
.logo span {
  color: #6dd6c3;
}
.menu {
  margin-top: 40px;
}
.menu-item {
  display: block;
  padding: 12px;
  margin-bottom: 10px;
  border-radius: 6px;
  color: #b9d1dc;
  text-decoration: none;
}
.menu-item.active {
  background: #355f6f;
  color: #6dd6c3;
}

/* MAIN */
.main {
  flex: 1;
  padding: 30px;
}
.topbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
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

.btn-add {
  background: #2c4654;
  color: #fff;
  border: none;
  padding: 10px 18px;
  border-radius: 8px;
  margin-bottom: 25px;
  cursor: pointer;
}

/* CARDS */
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 20px;
}
.card {
  background: #fff;
  padding: 20px;
  border-radius: 14px;
}
.icon {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  margin-bottom: 10px;
}
.card h4 {
  margin-bottom: 6px;
}
.card p {
  color: #6b7a90;
  font-size: 14px;
}
.footer {
  display: flex;
  justify-content: space-between;
  margin-top: 15px;
  font-size: 14px;
}
.footer span {
  color: #2ecc71;
}
.footer a {
  color: #6b7a90;
  text-decoration: none;
}
</style>
