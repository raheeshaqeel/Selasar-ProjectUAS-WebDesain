// Menyesuaikan tautan profil & warna avatar dengan peran yang dipilih
// di halaman choose-role (disimpan di localStorage oleh minat.js).
// Tanpa peran tersimpan, tampilan default (kreator) dipakai.
let peran = null;
try {
  peran = localStorage.getItem("selasarRole");
} catch (e) {}

if (peran === "warga") {
  document.querySelectorAll("[data-profil-link]").forEach((link) => {
    link.href = link.dataset.profilWarga;
    const avatar = link.querySelector(".avatar");
    if (avatar) avatar.classList.remove("is-kreator");
  });
}
