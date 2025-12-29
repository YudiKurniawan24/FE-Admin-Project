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

        <div class="menu-item">Data Dinas</div>
      </nav>

      <div class="logout">Log Out</div>
    </aside>

    <!-- MAIN -->
    <main class="main">
      <header class="topbar">
        <h3>Manajemen Pengguna Sistem</h3>
        <div class="avatar">A</div>
      </header>

      <!-- SEARCH & BUTTON -->
      <div class="toolbar">
        <input
          type="text"
          placeholder="Cari nama atau email..."
          class="search"
        />
        <button class="btn-primary">+ Tambah User</button>
      </div>

      <!-- TABLE -->
      <section class="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>PENGGUNA</th>
              <th>ROLE / JABATAN</th>
              <th>STATUS</th>
              <th>AKSI</th>
            </tr>
          </thead>

          <tbody>
            <tr v-for="user in users" :key="user.id">
              <td>
                <strong>{{ user.nama }}</strong><br />
                <small>{{ user.email }}</small>
              </td>

              <td>{{ user.role }}</td>

              <td>
                <span
                  class="badge"
                  :class="user.status === 'AKTIF' ? 'aktif' : 'blokir'"
                >
                  {{ user.status }}
                </span>
              </td>

              <td>
                <button class="btn-edit">Edit</button>
              </td>
            </tr>
          </tbody>
        </table>
      </section>
    </main>
  </div>
</template>

<script setup>
const users = [
  {
    id: 1,
    nama: 'Sarah Wulandari',
    email: 'sarah@gmail.com',
    role: 'Masyarakat Umum',
    status: 'AKTIF'
  },
  {
    id: 2,
    nama: 'Budi Santoso',
    email: 'budi.dinas@pekanbaru.go.id',
    role: 'Petugas Dinas PU',
    status: 'AKTIF'
  },
  {
    id: 3,
    nama: 'Joni Iskandar',
    email: 'joni123@yahoo.com',
    role: 'Masyarakat Umum',
    status: 'DIBLOKIR'
  }
]
</script>

<style scoped>
/* LAYOUT */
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

.logo span {
  color: #6dd6c3;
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

.topbar {
  display: flex;
  justify-content: space-between;
  margin-bottom: 30px;
}

.avatar {
  width: 36px;
  height: 36px;
  background: #cfd8dc;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* TOOLBAR */
.toolbar {
  display: flex;
  justify-content: space-between;
  margin-bottom: 20px;
}

.search {
  width: 300px;
  padding: 10px;
  border-radius: 6px;
  border: 1px solid #ddd;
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
  color: #8a9aa9;
  text-align: left;
}

td {
  padding: 15px 0;
  border-top: 1px solid #eee;
}

/* BADGE */
.badge {
  padding: 6px 14px;
  border-radius: 20px;
  font-size: 12px;
}

.aktif {
  background: #e6f7ee;
  color: #2ecc71;
}

.blokir {
  background: #ffecec;
  color: #ff4d4f;
}

/* BUTTON */
.btn-primary {
  background: #2c4654;
  color: #fff;
  border: none;
  padding: 10px 16px;
  border-radius: 6px;
  cursor: pointer;
}

.btn-edit {
  background: #4f9d8c;
  color: white;
  border: none;
  padding: 6px 14px;
  border-radius: 6px;
  cursor: pointer;
}
</style>
