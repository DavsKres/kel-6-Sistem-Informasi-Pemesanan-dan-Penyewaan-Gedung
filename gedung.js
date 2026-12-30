/* Halaman Kelola Gedung (khusus admin)
   Fitur: lihat, cari, tambah, ubah, hapus */

var modal = null;        // jendela form (pop-up)
var idDiedit = null;     // null = sedang menambah, angka = sedang mengubah gedung itu

if (wajibAdmin()) {
  tampilkanNavbarAdmin('gedung');
  modal = new bootstrap.Modal($('#modalForm'));

  // Pasang aksi ke tombol dan form
  $('#btnTambah').addEventListener('click', bukaFormTambah);
  $('#cari').addEventListener('input', tampilkanTabel);
  $('#form').addEventListener('submit', simpanForm);

  tampilkanTabel();
}

// ----- Menampilkan tabel -----
function tampilkanTabel() {
  var kataCari = $('#cari').value.toLowerCase();
  var semua = ambilData('gedung');
  var html = '';
  var nomor = 0;

  for (var i = 0; i < semua.length; i++) {
    var g = semua[i];

    // Lewati kalau tidak cocok dengan kata pencarian
    var teks = (g.nama + ' ' + g.alamat).toLowerCase();
    if (teks.indexOf(kataCari) === -1) {
      continue;
    }

    nomor++;
    html +=
      '<tr>' +
        '<td>' + nomor + '</td>' +
        '<td><img class="thumb" style="object-fit:cover" src="' + aman(g.foto) + '" alt="" onerror="this.style.visibility=\'hidden\'"></td>' +
        '<td><div class="fw-semibold">' + aman(g.nama) + '</div><div class="small text-secondary">' + aman(g.alamat) + '</div></td>' +
        '<td>' + g.kapasitas + ' orang</td>' +
        '<td><span class="fw-semibold">' + rupiah(g.harga) + '</span></td>' +
        '<td class="text-end text-nowrap">' +
          '<button class="btn btn-sm btn-outline-primary me-1" onclick="bukaFormUbah(' + g.id + ')"><i class="bi bi-pencil"></i></button>' +
          '<button class="btn btn-sm btn-outline-danger" onclick="hapusGedung(' + g.id + ')"><i class="bi bi-trash"></i></button>' +
        '</td>' +
      '</tr>';
  }

  if (html === '') {
    html = '<tr><td colspan="9" class="text-center text-secondary py-4">Belum ada data.</td></tr>';
  }
  $('#tbody').innerHTML = html;
  $('#info').textContent = nomor + ' data';
}

// ----- Membuka form -----
function bukaFormTambah() {
  idDiedit = null;
  $('#form').reset();
  $('#form').classList.remove('was-validated');
  $('#judulModal').textContent = 'Tambah gedung';
  modal.show();
}

function bukaFormUbah(id) {
  var g = cariById(ambilData('gedung'), id);
  idDiedit = id;

  $('#form').classList.remove('was-validated');
  $('#f-nama').value = g.nama;
  $('#f-kap').value = g.kapasitas;
  $('#f-harga').value = g.harga;
  $('#f-foto').value = g.foto;
  $('#f-alamat').value = g.alamat;
  $('#f-desk').value = g.deskripsi;

  $('#judulModal').textContent = 'Ubah gedung';
  modal.show();
}

// ----- Menyimpan form -----
function simpanForm(e) {
  e.preventDefault();
  $('#form').classList.add('was-validated');
  if ($('#form').checkValidity() === false) {
    return;   // ada isian yang belum benar
  }

  var semua = ambilData('gedung');

  if (idDiedit === null) {
    // TAMBAH: buat data baru
    semua.push({
      id: idBaru(semua),
      nama: $('#f-nama').value.trim(),
      kapasitas: Number($('#f-kap').value),
      harga: Number($('#f-harga').value),
      foto: $('#f-foto').value.trim(),
      alamat: $('#f-alamat').value.trim(),
      deskripsi: $('#f-desk').value.trim()
    });
  } else {
    // UBAH: perbarui data yang ada
    var g = cariById(semua, idDiedit);
    g.nama = $('#f-nama').value.trim();
    g.kapasitas = Number($('#f-kap').value);
    g.harga = Number($('#f-harga').value);
    g.foto = $('#f-foto').value.trim();
    g.alamat = $('#f-alamat').value.trim();
    g.deskripsi = $('#f-desk').value.trim();
  }

  simpanData('gedung', semua);
  modal.hide();
  tampilkanTabel();
}

// ----- Menghapus -----
function hapusGedung(id) {
  // Gedung yang sudah dipakai pemesanan tidak boleh dihapus
  var pesanan = ambilData('pemesanan');
  for (var i = 0; i < pesanan.length; i++) {
    if (pesanan[i].gedungId === id) {
      alert('Tidak bisa dihapus karena masih dipakai di data pemesanan.');
      return;
    }
  }

  if (confirm('Hapus data ini?') === false) {
    return;
  }

  // Simpan semua gedung KECUALI yang dihapus
  var semua = ambilData('gedung');
  var sisa = [];
  for (var j = 0; j < semua.length; j++) {
    if (semua[j].id !== id) {
      sisa.push(semua[j]);
    }
  }
  simpanData('gedung', sisa);
  tampilkanTabel();
}
