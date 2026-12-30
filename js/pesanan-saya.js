/* Halaman Pesanan Saya (pelanggan): lihat, cari, batalkan */

if (wajibLogin()) {
  tampilkanNavbarTW('pesanan');
  $('#cari').addEventListener('input', tampilkanTabel);
  tampilkanTabel();
}

function tampilkanTabel() {
  var kata = $('#cari').value.toLowerCase();
  var semua = ambilData('pemesanan');
  var html = '';
  var nomor = 0;

  for (var i = 0; i < semua.length; i++) {
    var p = semua[i];
    if (p.user !== userLogin().username) continue;     // hanya pesanan milik sendiri
    if ((namaGedung(p.gedungId) + ' ' + p.status).toLowerCase().indexOf(kata) === -1) continue;

    var aksi = '-';
    if (p.status === 'Menunggu') {
      aksi = '<button class="cursor-pointer rounded border border-red-600 px-2 py-1 text-sm text-red-600" onclick="batalkanPesanan(' + p.id + ')">Batalkan</button>';
    }
    nomor++;
    html += '<tr class="border-t border-slate-200">' +
      '<td class="p-3">' + nomor + '</td>' +
      '<td class="p-3">' + aman(namaGedung(p.gedungId)) + '</td>' +
      '<td class="p-3">' + tanggal(p.tglMulai) + ' - ' + tanggal(p.tglSelesai) + '</td>' +
      '<td class="p-3">' + rupiah(p.total) + '</td>' +
      '<td class="p-3">' + aman(p.status) + '</td>' +
      '<td class="p-3">' + aksi + '</td></tr>';
  }

  $('#tbody').innerHTML = html || '<tr><td colspan="6" class="p-6 text-center text-slate-500">Belum ada pesanan.</td></tr>';
}

function batalkanPesanan(id) {
  if (!confirm('Batalkan pemesanan ini?')) return;
  var semua = ambilData('pemesanan');
  var p = cariById(semua, id);
  if (p !== null && p.user === userLogin().username) {
    p.status = 'Dibatalkan';
    simpanData('pemesanan', semua);
  }
  tampilkanTabel();
}
