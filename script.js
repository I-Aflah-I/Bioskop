// ==== VALIDASI FORM DAN PREVIEW HARGA ====

const form = document.getElementById("formPemesanan");
const hargaTiket = 50000;

// Ketika form dikirim
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const nama = document.getElementById("nama").value.trim();
  const email = document.getElementById("email").value.trim();
  const film = document.getElementById("film").value;
  const jumlah = document.getElementById("jumlah").value;

  const errorNama = document.getElementById("error-nama");
  const errorEmail = document.getElementById("error-email");
  const errorFilm = document.getElementById("error-film");
  const errorJumlah = document.getElementById("error-jumlah");

  // Reset error
  errorNama.textContent = "";
  errorEmail.textContent = "";
  errorFilm.textContent = "";
  errorJumlah.textContent = "";

  let valid = true;

  // Validasi nama
  if (nama === "") {
    errorNama.textContent = "Nama tidak boleh kosong.";
    valid = false;
  }

  // Validasi email
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (email === "") {
    errorEmail.textContent = "Email tidak boleh kosong.";
    valid = false;
  } else if (!emailPattern.test(email)) {
    errorEmail.textContent = "Format email tidak valid.";
    valid = false;
  }

  // Validasi film
  if (film === "") {
    errorFilm.textContent = "Pilih film terlebih dahulu.";
    valid = false;
  }

  // Validasi jumlah tiket
  if (jumlah === "" || jumlah < 1 || jumlah > 10) {
    errorJumlah.textContent = "Jumlah tiket harus antara 1–10.";
    valid = false;
  }

  // Jika valid
  if (valid) {
    alert(`Terima kasih ${nama}, kamu telah memesan ${jumlah} tiket untuk "${film}".`);
    form.reset(); // Reset form setelah submit
    document.getElementById("previewHarga").textContent = "Total: Rp 0";
  }
});

// ==== Preview harga total otomatis ====
document.getElementById("jumlah").addEventListener("input", function () {
  const total = this.value * hargaTiket;
  document.getElementById("previewHarga").textContent =
    `Total: Rp ${isNaN(total) ? 0 : total.toLocaleString("id-ID")}`;
});
