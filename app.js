/* =========================================================
   app.js - kode yang dipakai SEMUA halaman
   Isi file ini:
   1. Penyimpanan data (localStorage)
   2. Data awal (contoh)
   3. Login / logout
   4. Fungsi bantu (format rupiah, tanggal, dll)
   Catatan: ini hanya untuk belajar, password tidak dienkripsi.
   ========================================================= */


/* ---------- 1. PENYIMPANAN DATA ---------- */
// Data disimpan di localStorage browser dengan awalan "sg_".
// Contoh: ambilData('gedung') -> daftar semua gedung.

function ambilData(nama) {
  var teks = null;
  try {
    teks = localStorage.getItem('sg_' + nama);
  } catch (e) {
    teks = null;
  }

  if (teks) {
    return JSON.parse(teks);
  }
  // Belum pernah disimpan -> pakai data awal
  return JSON.parse(JSON.stringify(DATA_AWAL[nama]));
}

function simpanData(nama, isi) {
  try {
    localStorage.setItem('sg_' + nama, JSON.stringify(isi));
  } catch (e) {
    alert('Data tidak bisa disimpan di browser ini.');
  }
}

// Cari nomor id baru = id terbesar + 1
function idBaru(daftar) {
  var terbesar = 0;
  for (var i = 0; i < daftar.length; i++) {
    if (daftar[i].id > terbesar) {
      terbesar = daftar[i].id;
    }
  }
  return terbesar + 1;
}

// Cari 1 data berdasarkan id (kalau tidak ketemu hasilnya null)
function cariById(daftar, id) {
  for (var i = 0; i < daftar.length; i++) {
    if (daftar[i].id === Number(id)) {
      return daftar[i];
    }
  }
  return null;
}


/* ---------- 2. DATA AWAL ---------- */
var DATA_AWAL = {
  users: [
    { username: 'admin', password: 'admin123', nama: 'Administrator', role: 'admin' },
    { username: 'user', password: '1234', nama: 'Pelanggan Demo', role: 'pelanggan' }
  ],

  gedung: [
    { id: 1, nama: 'Gedung Graha Cendana', kapasitas: 500, harga: 7500000,
      alamat: 'Jl. Margonda Raya, Depok', foto: 'img/gedung1.jpg', deskripsi: 'AC, panggung, toilet, parkir' },
    { id: 2, nama: 'Aula Nusantara', kapasitas: 250, harga: 4000000,
      alamat: 'Jl. Juanda, Depok', foto: 'img/gedung2.jpg', deskripsi: 'AC, panggung, toilet, parkir' },
    { id: 3, nama: 'Balai Serbaguna Melati', kapasitas: 150, harga: 2500000,
      alamat: 'Jl. Nusantara, Depok', foto: 'img/gedung3.jpg', deskripsi: 'AC, panggung, toilet, parkir' },
    { id: 4, nama: 'Ballroom Arunika', kapasitas: 800, harga: 12000000,
      alamat: 'Jl. Kartini, Depok', foto: 'img/gedung4.jpg', deskripsi: 'AC, panggung, toilet, parkir' }
  ],

  pelanggan: [],
  pemesanan: []
};


/* ---------- 3. LOGIN / LOGOUT ---------- */

// Ambil data user yang sedang login (null kalau belum login)
function userLogin() {
  var username = null;
  try {
    username = localStorage.getItem('sg_sesi');
  } catch (e) {
    username = null;
  }

  var semuaUser = ambilData('users');
  for (var i = 0; i < semuaUser.length; i++) {
    if (semuaUser[i].username === username) {
      return semuaUser[i];
    }
  }
  return null;
}

function adalahAdmin() {
  var u = userLogin();
  if (u !== null && u.role === 'admin') {
    return true;
  }
  return false;
}

// Coba login. Hasilnya true (berhasil) atau false (gagal)
function prosesLogin(username, password) {
  var semuaUser = ambilData('users');
  for (var i = 0; i < semuaUser.length; i++) {
    var u = semuaUser[i];
    if (u.username === username && u.password === password) {
      localStorage.setItem('sg_sesi', username);
      return true;
    }
  }
  return false;
}

// Daftar akun baru. Hasilnya teks error, atau '' kalau berhasil
function prosesDaftar(nama, username, password) {
  var semuaUser = ambilData('users');

  if (nama === '' || username === '') {
    return 'Nama dan username wajib diisi.';
  }
  for (var i = 0; i < semuaUser.length; i++) {
    if (semuaUser[i].username.toLowerCase() === username.toLowerCase()) {
      return 'Username sudah dipakai.';
    }
  }

  semuaUser.push({ username: username, password: password, nama: nama, role: 'pelanggan' });
  simpanData('users', semuaUser);
  return '';
}

function logout() {
  localStorage.removeItem('sg_sesi');
  location.href = 'index.html';
}

// Dipakai di halaman yang wajib login.
// Hasil true = boleh lanjut. Hasil false = dialihkan ke halaman login.
function wajibLogin() {
  if (userLogin() !== null) {
    return true;
  }
  var halaman = location.pathname.split('/').pop();   // contoh: "pesan.html"
  location.href = 'login.html?next=' + encodeURIComponent(halaman + location.search);
  return false;
}

// Dipakai di halaman khusus admin
function wajibAdmin() {
  if (wajibLogin() === false) {
    return false;
  }
  if (adalahAdmin() === false) {
    location.href = 'pesanan-saya.html';
    return false;
  }
  return true;
}


/* ---------- 4. FUNGSI BANTU ---------- */

// Singkatan: $('#nama') sama dengan document.querySelector('#nama')
function $(selector) {
  return document.querySelector(selector);
}

// Mengamankan teks sebelum dimasukkan ke HTML (mencegah kode jahat)
function aman(teks) {
  if (teks === null || teks === undefined) {
    return '';
  }
  return String(teks)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// 7500000 -> "Rp 7.500.000"
function rupiah(angka) {
  return 'Rp ' + Number(angka || 0).toLocaleString('id-ID');
}

// "2026-12-25" -> "25 Des 2026"
function tanggal(teks) {
  if (!teks) {
    return '-';
  }
  var d = new Date(teks + 'T00:00');
  return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
}

// Tanggal hari ini dalam bentuk "2026-12-20"
function hariIni() {
  var d = new Date();
  var bulan = String(d.getMonth() + 1).padStart(2, '0');
  var tgl = String(d.getDate()).padStart(2, '0');
  return d.getFullYear() + '-' + bulan + '-' + tgl;
}

// Hitung jumlah hari dari tanggal mulai sampai selesai (dihitung dua-duanya)
function hitungHari(mulai, selesai) {
  if (mulai === '' || selesai === '' || selesai < mulai) {
    return 0;
  }
  var selisihMs = Date.parse(selesai) - Date.parse(mulai);
  return Math.round(selisihMs / 86400000) + 1;
}

// Style foto latar: dipakai di CSS lewat variabel --img
function styleFoto(gedung) {
  if (!gedung.foto) {
    return '';
  }
  return "--img:url('" + gedung.foto + "')";
}

function namaGedung(id) {
  var g = cariById(ambilData('gedung'), id);
  if (g === null) {
    return '(dihapus)';
  }
  return g.nama;
}

function namaPelanggan(id) {
  var p = cariById(ambilData('pelanggan'), id);
  if (p === null) {
    return '(dihapus)';
  }
  return p.nama;
}

// Label status berwarna: Menunggu / Dikonfirmasi / Selesai / Dibatalkan
function badgeStatus(status) {
  return '<span class="badge rounded-pill st-' + aman(status) + '">' + aman(status) + '</span>';
}

// Cek apakah gedung sudah dipesan di rentang tanggal tersebut.
// idDiabaikan = id pemesanan yang sedang diedit (supaya tidak bentrok dengan dirinya sendiri)
function adaBentrok(gedungId, mulai, selesai, idDiabaikan) {
  var semua = ambilData('pemesanan');
  for (var i = 0; i < semua.length; i++) {
    var p = semua[i];
    if (p.id === idDiabaikan) continue;                    // lewati diri sendiri
    if (p.gedungId !== Number(gedungId)) continue;         // gedung lain
    if (p.status === 'Dibatalkan') continue;               // sudah batal
    if (mulai <= p.tglSelesai && selesai >= p.tglMulai) {  // tanggalnya tumpang tindih
      return true;
    }
  }
  return false;
}
