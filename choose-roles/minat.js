// Halaman pilih minat (dipakai warga.html dan kreator.html).
// Peran dibaca dari <body data-role="warga|kreator">.
const peran = document.body.dataset.role;
const roleCards = document.querySelectorAll(".role-card");

// Pilih / batalkan kategori
roleCards.forEach((card) => {
  card.addEventListener("click", function () {
    this.classList.toggle("selected");
    this.setAttribute("aria-pressed", this.classList.contains("selected"));
  });
});

// Tombol Selanjutnya
const nextButton = document.getElementById("nextButton");

nextButton.addEventListener("click", function () {
  const selectedInterests = Array.from(
    document.querySelectorAll(".role-card.selected"),
  ).map((card) => card.dataset.interest);

  // Validasi: minimal satu kategori
  if (selectedInterests.length === 0) {
    alert("Pilih minimal satu kategori yang kamu minati!");
    return;
  }

  // Simpan peran & minat (dipakai halaman beranda/profil)
  try {
    localStorage.setItem("selasarRole", peran);
    localStorage.setItem(`${peran}Interests`, JSON.stringify(selectedInterests));
  } catch (e) {
    // localStorage bisa diblokir browser; lanjut saja ke beranda
  }

  window.location.href = "../home-page/index.html";
});
