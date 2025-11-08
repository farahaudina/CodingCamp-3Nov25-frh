// Menampilkan pesan sambutan saat halaman dibuka
function welcomeMessage() {
  let name = prompt("Please enter your name:");

  if(name != null) {
    document.getElementById("welcome-speech").innerHTML = "Hello " + name + ", welcome to Nara company!";
    
  }
}

// Validasi form kontak (template kosong, bisa kamu isi sesuai kebutuhan)
function validateForm() {
  // Ambil nilai dari input
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let message = document.getElementById("message").value.trim();

  // Cek apakah ada yang kosong
  if (name === "" || email === "" || message === "") {
    alert("Please fill in all fields before submitting.");
    return false; // Mencegah form dikirim
  }

  // Cek format email sederhana
  let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    alert("Please enter a valid email address.");
    return false;
  }

  // Kalau semua valid
  return true;
}

