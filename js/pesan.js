/* Halaman Pesan Gedung (form untuk pelanggan) */

if (wajibLogin()) {
  tampilkanNavbarTW('pesan');
  if (adalahAdmin()) $('#lihat').href = 'pemesanan.html';

  // Isi nama otomatis dari akun yang login
  $('#nama').value = userLogin().nama;

  // Tanggal tidak boleh sebelum hari ini
  $('#mulai').min = hariIni();
  $('#selesai').min = hariIni();

  // Isi pilihan gedung
  var semuaGedung = ambilData('gedung');
  var pilihan = '';
  for (var i = 0; i < semuaGedung.length; i++) {
    var g = semuaGedung[i];
    pilihan += '<option value="' + g.id + '">' + aman(g.nama) + ' - ' + rupiah(g.harga) + '/hari</option>';
  }
  $('#gedung').insertAdjacentHTML('beforeend', pilihan);

  // Kalau dibuka dari tombol "Pesan Gedung Ini" (pesan.html?gedung=2), pilih gedung itu
  var gedungDipilih = new URLSearchParams(location.search).get('gedung');
  if (gedungDipilih !== null) {
    $('#gedung').value = gedungDipilih;
  }

  $('#form').addEventListener('input', hitungRingkasan);
  $('#form').addEventListener('submit', kirimPesanan);
  hitungRingkasan();
}

// Perbarui kotak ringkasan (nama gedung, harga, jumlah hari, total)
function hitungRingkasan() {
  tampilkanError('');   // pesan merah hilang saat isian diubah
  var g = cariById(ambilData('gedung'), $('#gedung').value);
  var hari = hitungHari($('#mulai').value, $('#selesai').value);

  if (hari > 0) {
    $('#jml').value = hari + ' hari';
    $('#rHari').textContent = hari + ' hari';
  } else {
    $('#jml').value = '-';
    $('#rHari').textContent = '-';
  }

  if (g !== null) {
    $('#fotoGedung').src = g.foto;
    $('#fotoGedung').classList.toggle('hidden', !g.foto);
    $('#namaG').textContent = g.nama;
    $('#infoG').textContent = g.kapasitas + ' orang - ' + g.alamat;
    $('#rHarga').textContent = rupiah(g.harga);
    $('#rTotal').textContent = rupiah(g.harga * hari);
  } else {
    $('#fotoGedung').classList.add('hidden');
    $('#namaG').textContent = 'Belum memilih gedung';
    $('#infoG').textContent = 'Pilih gedung untuk melihat detail.';
    $('#rHarga').textContent = '-';
    $('#rTotal').textContent = rupiah(0);
  }
}

// Menampilkan / menyembunyikan pesan error merah
function tampilkanError(pesan) {
  $('#galat').textContent = pesan;
  if (pesan === '') {
    $('#galat').classList.add('hidden');
  } else {
    $('#galat').classList.remove('hidden');
  }
}

// Dijalankan saat tombol kirim ditekan
function kirimPesanan(e) {
  e.preventDefault();
  tampilkanError('');
  if ($('#form').reportValidity() === false) {   // browser menunjukkan isian yang salah
    return;
  }

  var gedung = cariById(ambilData('gedung'), $('#gedung').value);
  var mulai = $('#mulai').value;
  var selesai = $('#selesai').value;
  var jumlahHari = hitungHari(mulai, selesai);

  // Pengecekan tanggal
  if (selesai < mulai) {
    tampilkanError('Tanggal selesai tidak boleh lebih awal dari tanggal mulai.');
    return;
  }
  if (adaBentrok(gedung.id, mulai, selesai, null)) {
    tampilkanError('Gedung sudah dipesan pada tanggal tersebut. Pilih tanggal lain.');
    return;
  }

  // Langkah 1: cari pelanggan dengan no. HP ini, kalau belum ada buat baru
  var semuaPelanggan = ambilData('pelanggan');
  var hp = $('#hp').value.trim();
  var pelanggan = null;
  for (var i = 0; i < semuaPelanggan.length; i++) {
    if (semuaPelanggan[i].hp === hp) {
      pelanggan = semuaPelanggan[i];
    }
  }
  if (pelanggan === null) {
    pelanggan = { id: idBaru(semuaPelanggan), nama: $('#nama').value.trim(), hp: hp, email: '', alamat: '' };
    semuaPelanggan.push(pelanggan);
    simpanData('pelanggan', semuaPelanggan);
  }

  // Langkah 2: simpan pemesanan
  var semuaPesanan = ambilData('pemesanan');
  semuaPesanan.push({
    id: idBaru(semuaPesanan),
    pelangganId: pelanggan.id,
    gedungId: gedung.id,
    tglMulai: mulai,
    tglSelesai: selesai,
    total: gedung.harga * jumlahHari,
    status: 'Menunggu',
    user: userLogin().username,
    catatan: $('#catatan').value.trim()
  });
  simpanData('pemesanan', semuaPesanan);

  // Langkah 3: tampilkan pesan sukses
  $('#areaForm').classList.add('hidden');
  $('#ringkas').textContent = gedung.nama + ', ' + tanggal(mulai) + ' - ' + tanggal(selesai) +
    ' (' + jumlahHari + ' hari). Total ' + rupiah(gedung.harga * jumlahHari) + '.';
  $('#sukses').classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
