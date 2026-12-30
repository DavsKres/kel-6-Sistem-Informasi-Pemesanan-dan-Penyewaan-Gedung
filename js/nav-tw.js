/* Navbar versi Tailwind (dipakai halaman frontend).
   Butuh app.js: userLogin(), adalahAdmin(), logout(), aman() */

function tampilkanNavbarTW(aktif) {
  var user = userLogin();
  var menu = [
    ['beranda', 'index.html', 'Beranda'],
    ['promosi', 'promosi.html', 'Promo'],
    ['pesan', 'pesan.html', 'Pesan']
  ];
  if (adalahAdmin()) {
    menu.push(['dashboard', 'dashboard.html', 'Dashboard']);
  } else if (user !== null) {
    menu.push(['pesanan', 'pesanan-saya.html', 'Pesanan saya']);
  }

  var html = '';
  for (var i = 0; i < menu.length; i++) {
    var warna = menu[i][0] === aktif ? 'text-emas font-semibold' : 'text-slate-300 hover:text-white';
    html += '<a class="' + warna + '" href="' + menu[i][1] + '">' + menu[i][2] + '</a>';
  }

  if (user !== null) {
    html += '<button onclick="logout()" class="cursor-pointer rounded-lg border border-white px-3 py-1 text-white">Keluar (' + aman(user.username) + ')</button>';
  } else {
    html += '<a href="login.html" class="rounded-lg bg-emas px-3 py-1 text-navy">Masuk</a>';
  }

  $('#nav').innerHTML =
    '<nav class="bg-navy border-b-2 border-emas"><div class="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">' +
      '<a href="index.html" class="text-2xl font-bold font-serif text-emas">SewaGedung</a>' +
      '<div class="flex flex-wrap items-center gap-4">' + html + '</div>' +
    '</div></nav>';
}
