/* Halaman Data Pemesanan (khusus admin): lihat, cari, tambah, ubah, hapus */

var modal = null;
var idDiedit = null;     // null = menambah, angka = mengubah

if (wajibAdmin()) {
  tampilkanNavbarAdmin('pemesanan');
  modal = new bootstrap.Modal($('#modalForm'));

  $('#btnTambah').addEventListener('click', bukaFormTambah);
  $('#cari').addEventListener('input', tampilkanTabel);
  $('#form').addEventListener('submit', simpanForm);
  $('#form').addEventListener('input', hitungTotal);   // total diperbarui otomatis

  tampilkanTabel();
}

// ----- Menampilkan tabel -----
function tampilkanTabel() {
  var kataCari = $('#cari').value.toLowerCase();
  var semua = ambilData('pemesanan');
  var html = '';
  var nomor = 0;

  for (var i = 0; i < semua.length; i++) {
    var p = semua[i];

    var teks = (namaPelanggan(p.pelangganId) + ' ' + namaGedung(p.gedungId) + ' ' + p.status).toLowerCase();
    if (teks.indexOf(kataCari) === -1) {
      continue;
    }

    // Tombol aksi di kolom paling kanan
    var aksi =
      '<button class="btn btn-sm btn-outline-primary me-1" onclick="bukaFormUbah(' + p.id + ')"><i class="bi bi-pencil"></i></button>' +
      '<button class="btn btn-sm btn-outline-danger" onclick="hapusPesanan(' + p.id + ')"><i class="bi bi-trash"></i></button>';

    nomor++;
    html +=
      '<tr>' +
        '<td>' + nomor + '</td>' +
        '<td><span class="fw-semibold">' + aman(namaPelanggan(p.pelangganId)) + '</span></td>' +
        '<td>' + aman(namaGedung(p.gedungId)) + '<div class="small text-secondary">' + aman(p.catatan) + '</div></td>' +
        '<td><span class="text-nowrap">' + tanggal(p.tglMulai) + ' - ' + tanggal(p.tglSelesai) + '</span></td>' +
        '<td><span class="text-nowrap fw-semibold">' + rupiah(p.total) + '</span></td>' +
        '<td>' + badgeStatus(p.status) + '</td>' +
        '<td class="text-end text-nowrap">' + aksi + '</td>' +
      '</tr>';
  }

  if (html === '') {
    html = '<tr><td colspan="9" class="text-center text-secondary py-4">Belum ada data.</td></tr>';
  }
  $('#tbody').innerHTML = html;
  $('#info').textContent = nomor + ' data';
}

// ----- Isi pilihan pelanggan & gedung di form -----
function isiPilihan() {
  var htmlPel = '<option value="">-- Pilih pelanggan --</option>';
  var semuaPel = ambilData('pelanggan');
  for (var i = 0; i < semuaPel.length; i++) {
    htmlPel += '<option value="' + semuaPel[i].id + '">' + aman(semuaPel[i].nama) + '</option>';
  }
  $('#f-pel').innerHTML = htmlPel;

  var htmlGed = '<option value="">-- Pilih gedung --</option>';
  var semuaGed = ambilData('gedung');
  for (var j = 0; j < semuaGed.length; j++) {
    htmlGed += '<option value="' + semuaGed[j].id + '">' + aman(semuaGed[j].nama) + '</option>';
  }
  $('#f-ged').innerHTML = htmlGed;
}

// Total = harga gedung x jumlah hari
function hitungTotal() {
  var g = cariById(ambilData('gedung'), $('#f-ged').value);
  if (g === null) {
    $('#f-total').value = 0;
  } else {
    $('#f-total').value = g.harga * hitungHari($('#f-mulai').value, $('#f-selesai').value);
  }
}

// ----- Membuka form -----
function bukaFormTambah() {
  idDiedit = null;
  $('#form').reset();
  $('#form').classList.remove('was-validated');
  isiPilihan();
  hitungTotal();
  $('#judulModal').textContent = 'Tambah pemesanan';
  modal.show();
}

function bukaFormUbah(id) {
  var p = cariById(ambilData('pemesanan'), id);
  idDiedit = id;

  $('#form').classList.remove('was-validated');
  isiPilihan();                       // pilihan harus diisi dulu sebelum nilainya dipilih
  $('#f-pel').value = p.pelangganId;
  $('#f-ged').value = p.gedungId;
  $('#f-mulai').value = p.tglMulai;
  $('#f-selesai').value = p.tglSelesai;
  $('#f-status').value = p.status;
  hitungTotal();

  $('#judulModal').textContent = 'Ubah pemesanan';
  modal.show();
}

// ----- Menyimpan form -----
function simpanForm(e) {
  e.preventDefault();
  $('#form').classList.add('was-validated');
  if ($('#form').checkValidity() === false) {
    return;
  }

  var gedungId = Number($('#f-ged').value);
  var pelangganId = Number($('#f-pel').value);
  var mulai = $('#f-mulai').value;
  var selesai = $('#f-selesai').value;
  var status = $('#f-status').value;

  // Pengecekan
  if (selesai < mulai) {
    alert('Tanggal selesai tidak boleh lebih awal dari tanggal mulai.');
    return;
  }
  if (status !== 'Dibatalkan' && adaBentrok(gedungId, mulai, selesai, idDiedit)) {
    alert('Gedung sudah dipesan pada tanggal tersebut.');
    return;
  }

  var gedung = cariById(ambilData('gedung'), gedungId);
  var total = gedung.harga * hitungHari(mulai, selesai);
  var semua = ambilData('pemesanan');

  if (idDiedit === null) {
    semua.push({
      id: idBaru(semua),
      pelangganId: pelangganId,
      gedungId: gedungId,
      tglMulai: mulai,
      tglSelesai: selesai,
      status: status,
      total: total
    });
  } else {
    var p = cariById(semua, idDiedit);
    p.pelangganId = pelangganId;
    p.gedungId = gedungId;
    p.tglMulai = mulai;
    p.tglSelesai = selesai;
    p.status = status;
    p.total = total;
  }

  simpanData('pemesanan', semua);
  modal.hide();
  tampilkanTabel();
}

// ----- Hapus (admin) -----
function hapusPesanan(id) {
  if (confirm('Hapus data ini?') === false) {
    return;
  }

  var semua = ambilData('pemesanan');
  var sisa = [];
  for (var i = 0; i < semua.length; i++) {
    if (semua[i].id !== id) {
      sisa.push(semua[i]);
    }
  }
  simpanData('pemesanan', sisa);
  tampilkanTabel();
}
