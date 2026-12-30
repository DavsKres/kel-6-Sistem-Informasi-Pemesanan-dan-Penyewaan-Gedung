/* Topbar dan sidebar AdminLTE (dipakai halaman admin) */

function tampilkanNavbarAdmin(aktif) {
  var menu = [
    ['dashboard', 'Dashboard', 'bi-speedometer2'],
    ['gedung', 'Data Gedung', 'bi-buildings'],
    ['pelanggan', 'Data Pelanggan', 'bi-people'],
    ['pemesanan', 'Data Pemesanan', 'bi-calendar-check']
  ];

  var html = '';
  for (var i = 0; i < menu.length; i++) {
    var kelas = menu[i][0] === aktif ? 'nav-link active' : 'nav-link';
    html += '<li class="nav-item"><a class="' + kelas + '" href="' + menu[i][0] + '.html">' +
            '<i class="nav-icon bi ' + menu[i][2] + '"></i><p>' + menu[i][1] + '</p></a></li>';
  }

  $('#topbar').innerHTML =
    '<div class="container-fluid">' +
      '<button class="btn" data-lte-toggle="sidebar" aria-label="Buka menu"><i class="bi bi-list fs-4"></i></button>' +
      '<div class="ms-auto">' +
        '<a class="btn btn-sm btn-outline-secondary me-2" href="index.html">Lihat situs</a>' +
        '<button class="btn btn-sm btn-outline-danger" onclick="logout()">Keluar (' + aman(userLogin().username) + ')</button>' +
      '</div>' +
    '</div>';

  $('#sidebar').innerHTML =
    '<div class="sidebar-brand"><a href="dashboard.html" class="brand-link"><span class="brand-text">SewaGedung</span></a></div>' +
    '<div class="sidebar-wrapper"><nav class="mt-2"><ul class="nav sidebar-menu flex-column">' + html + '</ul></nav></div>';
}
