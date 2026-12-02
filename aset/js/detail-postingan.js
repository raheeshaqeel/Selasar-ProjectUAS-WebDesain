const detailPostingan = document.querySelector(".detail-postingan");
const detailGambar = document.getElementById("detailgambar");
const btnTitik = document.getElementById("btn-titik");
const menuOpsi = document.getElementById("menu-opsi");
const formKomentar = document.getElementById("formKomentar");
const inputKomentar = document.getElementById("inputKomentar");
const detailKomentar = document.getElementById("detailKomentar");

// 1. Ganti gambar otomatis dari URL (?img=...) saat buka detail-karya.html
const params = new URLSearchParams(window.location.search);
const imgUrl = params.get("img");
if (imgUrl && detailGambar) {
  detailGambar.src = imgUrl;
}

// 2. Klik kartu karya di profil-kreator.html -> buka modal atau pindah ke detail-karya.html
document.querySelectorAll(".karya-item").forEach((item) => {
  item.style.cursor = "pointer";
  item.addEventListener("click", (e) => {
    e.preventDefault();
    const img = item.querySelector("img");
    const imgSrc = img ? img.getAttribute("src") : "img/karya1.png";

    if (detailPostingan) {
      if (detailGambar) detailGambar.src = imgSrc;
      detailPostingan.classList.add("show");
    } else {
      window.location.href = `detail-postingan.html?img=${imgSrc}`;
    }
  });
});

// 3. Klik area gelap di luar kartu -> tutup modal / kembali ke profil
if (detailPostingan) {
  detailPostingan.addEventListener("click", (e) => {
    if (e.target === detailPostingan) {
      if (menuOpsi) menuOpsi.classList.remove("show");

      if (detailPostingan.classList.contains("show")) {
        detailPostingan.classList.remove("show");
      } else {
        window.location.href = "profil-kreator.html";
      }
    }
  });
}

// 4. Buka & tutup menu titik tiga
if (btnTitik && menuOpsi) {
  btnTitik.addEventListener("click", (e) => {
    e.stopPropagation();
    menuOpsi.classList.toggle("show");
  });

  document.addEventListener("click", () => {
    menuOpsi.classList.remove("show");
  });
}

// 5. Tambah komentar baru saat form dikirim
if (formKomentar && inputKomentar && detailKomentar) {
  formKomentar.addEventListener("submit", (e) => {
    e.preventDefault();
    const teks = inputKomentar.value.trim();
    if (!teks) return;

    const item = document.createElement("div");
    item.className = "komentar-item";
    item.innerHTML = `
      <img src="img/profil.png" alt="hanjehanje" />
      <div>
        <p><strong>hanjehanje</strong> ${teks}</p>
        <small>Baru saja &nbsp; Balas</small>
      </div>
    `;
    detailKomentar.appendChild(item);
    detailKomentar.scrollTop = detailKomentar.scrollHeight;
    inputKomentar.value = "";
  });
}
