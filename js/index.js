/* Halaman Beranda: carousel dan 3 gedung pertama */

tampilkanNavbarTW('beranda');

// ----- Carousel -----
var slide = document.querySelectorAll('.slide');
var posisi = 0;

function geser(arah) {
  slide[posisi].classList.add('hidden');
  posisi = (posisi + arah + slide.length) % slide.length;   // kembali ke awal setelah slide terakhir
  slide[posisi].classList.remove('hidden');
}

$('#prev').addEventListener('click', function () { geser(-1); });
$('#next').addEventListener('click', function () { geser(1); });
setInterval(function () { geser(1); }, 5000);   // ganti otomatis tiap 5 detik

// ----- Daftar gedung -----
var semuaGedung = ambilData('gedung');
var html = '';

for (var i = 0; i < 3 && i < semuaGedung.length; i++) {
  var g = semuaGedung[i];
  html +=
    '<div class="rounded-2xl bg-white shadow-lg overflow-hidden">' +
      '<img src="' + aman(g.foto) + '" alt="' + aman(g.nama) + '" class="h-48 w-full object-cover bg-navy" onerror="this.removeAttribute(\'src\')">' +
      '<div class="p-5">' +
        '<h3 class="text-lg font-bold">' + aman(g.nama) + '</h3>' +
        '<p class="text-sm text-slate-500 mb-2">' + aman(g.alamat) + '</p>' +
        '<p class="mb-4">' + g.kapasitas + ' orang · <b>' + rupiah(g.harga) + '</b> / hari</p>' +
        '<a href="pesan.html?gedung=' + g.id + '" class="block rounded-lg bg-navy py-2 text-center font-semibold text-white">Pesan Gedung Ini</a>' +
      '</div>' +
    '</div>';
}

$('#daftarGedung').innerHTML = html;
