/* Halaman Masuk dan Daftar */

// ?next=... = halaman asal yang harus dibuka lagi setelah login
var tujuan = new URLSearchParams(location.search).get('next');
if (tujuan !== null && /^[\w\-]+\.html(\?.*)?$/.test(tujuan) === false) {
  tujuan = null;
}

// Admin ke Dashboard, pelanggan ke Beranda
function pindah() {
  location.href = tujuan || (adalahAdmin() ? 'dashboard.html' : 'index.html');
}

if (userLogin() !== null) {
  pindah();
}

// ----- Tab Masuk / Daftar -----
function pilihTab(daftar) {
  $('#tabMasuk').classList.toggle('hidden', daftar);
  $('#tabDaftar').classList.toggle('hidden', !daftar);
  $('#btnMasuk').classList.toggle('bg-navy', !daftar);
  $('#btnMasuk').classList.toggle('text-white', !daftar);
  $('#btnDaftar').classList.toggle('bg-navy', daftar);
  $('#btnDaftar').classList.toggle('text-white', daftar);
}
$('#btnMasuk').addEventListener('click', function () { pilihTab(false); });
$('#btnDaftar').addEventListener('click', function () { pilihTab(true); });

function tampilError(kotak, teks) {
  $(kotak).textContent = teks;
  $(kotak).classList.remove('hidden');
}

// ----- Form MASUK -----
$('#formMasuk').addEventListener('submit', function (e) {
  e.preventDefault();
  if (prosesLogin($('#mUser').value.trim(), $('#mPass').value)) {
    pindah();
  } else {
    tampilError('#pesanMasuk', 'Username atau password salah.');
  }
});

// ----- Form DAFTAR -----
$('#formDaftar').addEventListener('submit', function (e) {
  e.preventDefault();
  var username = $('#dUser').value.trim();
  var password = $('#dPass').value;
  var error = prosesDaftar($('#dNama').value.trim(), username, password);
  if (error !== '') {
    tampilError('#pesanDaftar', error);
    return;
  }
  prosesLogin(username, password);
  pindah();
});
