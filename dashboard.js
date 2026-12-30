/* Halaman Dashboard (khusus admin) */

if (wajibAdmin()) {
  tampilkanNavbarAdmin('dashboard');
  $('#sapa').textContent = 'Halo, ' + userLogin().nama + '. Ini ringkasan data Anda.';

  var semuaGedung = ambilData('gedung');
  var semuaPelanggan = ambilData('pelanggan');
  var semuaPesanan = ambilData('pemesanan');

  tampilkanKartu();
  tampilkanPesananTerbaru();
  tampilkanGrafikStatus();
}

// Hitung berapa pesanan yang statusnya sama dengan "status"
function hitungStatus(status) {
  var jumlah = 0;
  for (var i = 0; i < semuaPesanan.length; i++) {
    if (semuaPesanan[i].status === status) {
      jumlah++;
    }
  }
  return jumlah;
}

// 4 kotak angka di atas
function tampilkanKartu() {
  var kartu = [
    // [judul, angka, ikon, link]
    ['Total gedung', semuaGedung.length, 'bi-buildings', 'gedung.html'],
    ['Total pelanggan', semuaPelanggan.length, 'bi-people', 'pelanggan.html'],
    ['Total pemesanan', semuaPesanan.length, 'bi-calendar-check', 'pemesanan.html'],
    ['Menunggu konfirmasi', hitungStatus('Menunggu'), 'bi-hourglass-split', 'pemesanan.html']
  ];

  var html = '';
  for (var i = 0; i < kartu.length; i++) {
    var k = kartu[i];
    var warna = ['primary', 'success', 'warning', 'danger'][i];
    html +=
      '<div class="col-6 col-lg-3">' +
        '<div class="small-box text-bg-' + warna + '">' +
          '<div class="inner"><h3>' + k[1] + '</h3><p>' + k[0] + '</p></div>' +
          '<i class="small-box-icon bi ' + k[2] + '"></i>' +
          '<a href="' + k[3] + '" class="small-box-footer">Lihat data</a>' +
        '</div></div>';
  }
  $('#kartu').innerHTML = html;
}

// Tabel 5 pesanan terakhir (yang paling baru di atas)
function tampilkanPesananTerbaru() {
  var html = '';
  var mulaiDari = semuaPesanan.length - 1;
  var berhenti = Math.max(semuaPesanan.length - 5, 0);

  for (var i = mulaiDari; i >= berhenti; i--) {
    var p = semuaPesanan[i];
    html +=
      '<tr>' +
        '<td>' + aman(namaPelanggan(p.pelangganId)) + '</td>' +
        '<td>' + aman(namaGedung(p.gedungId)) + '</td>' +
        '<td class="text-nowrap">' + tanggal(p.tglMulai) + '</td>' +
        '<td class="text-nowrap">' + rupiah(p.total) + '</td>' +
        '<td>' + badgeStatus(p.status) + '</td>' +
      '</tr>';
  }

  if (html === '') {
    html = '<tr><td colspan="5" class="text-center text-secondary py-4">Belum ada pemesanan.</td></tr>';
  }
  $('#terbaru').innerHTML = html;
}

// Batang persentase per status
function tampilkanGrafikStatus() {
  var daftarStatus = ['Menunggu', 'Dikonfirmasi', 'Selesai', 'Dibatalkan'];
  var warna = ['warning', 'primary', 'success', 'secondary'];
  var html = '';

  for (var i = 0; i < daftarStatus.length; i++) {
    var jumlah = hitungStatus(daftarStatus[i]);
    var persen = 0;
    if (semuaPesanan.length > 0) {
      persen = Math.round(jumlah / semuaPesanan.length * 100);
    }

    html +=
      '<div class="mb-3">' +
        '<div class="d-flex justify-content-between small mb-1"><span>' + daftarStatus[i] + '</span><span class="text-secondary">' + jumlah + '</span></div>' +
        '<div class="progress" style="height:8px"><div class="progress-bar bg-' + warna[i] + '" style="width:' + persen + '%"></div></div>' +
      '</div>';
  }
  $('#status').innerHTML = html;
}
