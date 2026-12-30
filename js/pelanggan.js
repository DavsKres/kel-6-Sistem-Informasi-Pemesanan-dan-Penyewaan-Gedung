/* Halaman Kelola Pelanggan (khusus admin)
   Fitur: lihat, cari, tambah, ubah, hapus */

var modal = null;
var idDiedit = null;     // null = menambah, angka = mengubah

if (wajibAdmin()) {
  tampilkanNavbarAdmin('pelanggan');
  modal = new bootstrap.Modal($('#modalForm'));

  $('#btnTambah').addEventListener('click', bukaFormTambah);
  $('#cari').addEventListener('input', tampilkanTabel);
  $('#form').addEventListener('submit', simpanForm);

  tampilkanTabel();
}

function tampilkanTabel() {
  var kataCari = $('#cari').value.toLowerCase();
  var semua = ambilData('pelanggan');
  var html = '';
  var nomor = 0;

  for (var i = 0; i < semua.length; i++) {
    var p = semua[i];

    var teks = (p.nama + ' ' + p.hp + ' ' + p.email + ' ' + p.alamat).toLowerCase();
    if (teks.indexOf(kataCari) === -1) {
      continue;
    }

    nomor++;
    html +=
      '<tr>' +
        '<td>' + nomor + '</td>' +
        '<td><span class="fw-semibold">' + aman(p.nama) + '</span></td>' +
        '<td>' + aman(p.hp) + '</td>' +
        '<td>' + aman(p.email || '-') + '</td>' +
        '<td>' + aman(p.alamat || '-') + '</td>' +
        '<td class="text-end text-nowrap">' +
          '<button class="btn btn-sm btn-outline-primary me-1" onclick="bukaFormUbah(' + p.id + ')"><i class="bi bi-pencil"></i></button>' +
          '<button class="btn btn-sm btn-outline-danger" onclick="hapusPelanggan(' + p.id + ')"><i class="bi bi-trash"></i></button>' +
        '</td>' +
      '</tr>';
  }

  if (html === '') {
    html = '<tr><td colspan="9" class="text-center text-secondary py-4">Belum ada data.</td></tr>';
  }
  $('#tbody').innerHTML = html;
  $('#info').textContent = nomor + ' data';
}

function bukaFormTambah() {
  idDiedit = null;
  $('#form').reset();
  $('#form').classList.remove('was-validated');
  $('#judulModal').textContent = 'Tambah pelanggan';
  modal.show();
}

function bukaFormUbah(id) {
  var p = cariById(ambilData('pelanggan'), id);
  idDiedit = id;

  $('#form').classList.remove('was-validated');
  $('#f-nama').value = p.nama;
  $('#f-hp').value = p.hp;
  $('#f-email').value = p.email;
  $('#f-alamat').value = p.alamat;

  $('#judulModal').textContent = 'Ubah pelanggan';
  modal.show();
}

function simpanForm(e) {
  e.preventDefault();
  $('#form').classList.add('was-validated');
  if ($('#form').checkValidity() === false) {
    return;
  }

  var semua = ambilData('pelanggan');
  var hp = $('#f-hp').value.trim();

  // No. HP tidak boleh sama dengan pelanggan lain
  for (var i = 0; i < semua.length; i++) {
    if (semua[i].hp === hp && semua[i].id !== idDiedit) {
      alert('No. HP sudah terdaftar.');
      return;
    }
  }

  if (idDiedit === null) {
    semua.push({
      id: idBaru(semua),
      nama: $('#f-nama').value.trim(),
      hp: hp,
      email: $('#f-email').value.trim(),
      alamat: $('#f-alamat').value.trim()
    });
  } else {
    var p = cariById(semua, idDiedit);
    p.nama = $('#f-nama').value.trim();
    p.hp = hp;
    p.email = $('#f-email').value.trim();
    p.alamat = $('#f-alamat').value.trim();
  }

  simpanData('pelanggan', semua);
  modal.hide();
  tampilkanTabel();
}

function hapusPelanggan(id) {
  // Pelanggan yang sudah punya pemesanan tidak boleh dihapus
  var pesanan = ambilData('pemesanan');
  for (var i = 0; i < pesanan.length; i++) {
    if (pesanan[i].pelangganId === id) {
      alert('Tidak bisa dihapus karena masih dipakai di data pemesanan.');
      return;
    }
  }

  if (confirm('Hapus data ini?') === false) {
    return;
  }

  var semua = ambilData('pelanggan');
  var sisa = [];
  for (var j = 0; j < semua.length; j++) {
    if (semua[j].id !== id) {
      sisa.push(semua[j]);
    }
  }
  simpanData('pelanggan', sisa);
  tampilkanTabel();
}
