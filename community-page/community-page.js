// Data komunitas (ganti path gambar sesuai folder aset kamu)
const komunitas = {
  unica: {
    nama: "Unity Canvas",
    handle: "@Unity_Canvas",
    banner: "../aset/komunitas/unica.png",
    avatar: "../aset/komunitas/unica.png",
    pengikut: "12,3 rb pengikut",
    kategori: "Komunitas menggambar",
    deskripsi: "Unica open member nih. Komunitasnya terbuka untuk siapa saja, di mana saja, kapan saja, dan tidak ada batasan umur. Jika ingin bertanya, silakan menaruh komentar di bawah postingan ini!",
    post: "Unica open member nih. Komunitasnya terbuka untuk siapa saja, di mana saja, kapan saja, dan tidak ada batasan umur. Jika ingin bertanya, silakan menaruh komentar di bawah postingan ini!",
    media: "../aset/komunitas/unica-post.png"
  },
  ruangrupa: {
    nama: "ruangrupa",
    handle: "@ruangrupa",
    banner: "../aset/komunitas/ruangrupa.png",
    avatar: "../aset/komunitas/ruangrupa.png",
    pengikut: "10 rb pengikut",
    kategori: "Kolektif seni kontemporer",
    deskripsi: "Kolektif seni kontemporer yang bekerja lintas disiplin dan membuka ruang kolaborasi bagi seniman.",
    post: "Selamat datang di ruangrupa. Ikuti kami untuk kabar pameran dan kegiatan terbaru.",
    media: "../aset/komunitas/ruangrupa.png"
  },
  koma: {
    nama: "Teater KOMA",
    handle: "@Teater_KOMA",
    banner: "../aset/komunitas/teater-koma.png",
    avatar: "../aset/komunitas/teater-koma.png",
    pengikut: "13 rb pengikut",
    kategori: "Komunitas seni teater",
    deskripsi: "Komunitas seni teater yang rutin menggelar pementasan dan workshop.",
    post: "Jadwal pementasan terbaru sudah tersedia. Nantikan pengumumannya di sini.",
    media: "../aset/komunitas/teater-koma.png"
  }
};

const $ = (id) => document.getElementById(id);
const kartu = document.querySelectorAll(".community-card");

// Tampilkan detail komunitas
function tampilkanDetail(id) {
  const k = komunitas[id];
  if (!k) return;

  $("bannerDetail").src = k.banner;
  $("bannerDetail").alt = "Banner komunitas " + k.nama;
  $("namaDetail").textContent = k.nama;
  $("deskripsiDetail").textContent = k.deskripsi;
  $("pengikutDetail").textContent = k.pengikut;
  $("kategoriDetail").textContent = k.kategori;
  $("avatarPost").src = k.avatar;
  $("namaPost").textContent = k.nama;
  $("handlePost").textContent = k.handle;
  $("teksPost").textContent = k.post;
  $("mediaPost").src = k.media;
  $("mediaPost").alt = "Gambar postingan " + k.nama;

  kartu.forEach((c) => c.classList.toggle("is-active", c.dataset.id === id));

  // samakan status tombol ikuti di detail dengan kartunya
  const tombolKartu = document.querySelector(`.community-card[data-id="${id}"] [data-follow]`);
  setFollow($("btnFollowDetail"), tombolKartu.getAttribute("aria-pressed") === "true", true);
}

kartu.forEach((c) => {
  c.querySelector(".community-card__select").addEventListener("click", () => tampilkanDetail(c.dataset.id));
});

// Tombol ikuti (kartu & detail tetap sinkron)
function setFollow(btn, aktif, detail = false) {
  btn.setAttribute("aria-pressed", String(aktif));
  btn.textContent = aktif ? "Mengikuti" : (detail ? "+ Ikuti" : "Ikuti");
}

document.querySelectorAll("[data-follow]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const aktif = btn.getAttribute("aria-pressed") !== "true";
    const adalahDetail = btn.id === "btnFollowDetail";
    setFollow(btn, aktif, adalahDetail);

    const aktifId = document.querySelector(".community-card.is-active").dataset.id;
    if (adalahDetail) {
      setFollow(document.querySelector(`.community-card[data-id="${aktifId}"] [data-follow]`), aktif);
    } else if (btn.closest(".community-card").dataset.id === aktifId) {
      setFollow($("btnFollowDetail"), aktif, true);
    }
  });
});

// Filter pencarian
function pasangFilter(inputRef, formRef, itemSelector, kosongId, ambilTeks) {
  const ambil = (ref) => (typeof ref === "string" ? $(ref) : ref);
  const input = ambil(inputRef);
  const form = ambil(formRef);
  const kosong = $(kosongId);
  const saring = () => {
    const q = input.value.trim().toLowerCase();
    let ada = 0;
    document.querySelectorAll(itemSelector).forEach((el) => {
      const cocok = ambilTeks(el).toLowerCase().includes(q);
      el.hidden = !cocok;
      if (cocok) ada++;
    });
    kosong.hidden = ada > 0;
  };
  input.addEventListener("input", saring);
  form.addEventListener("submit", (e) => { e.preventDefault(); saring(); });
}

pasangFilter(document.querySelector(".topbar .search-box input"), document.querySelector(".topbar .search-box"), ".community-card", "kosongKomunitas",
  (el) => el.querySelector(".community-card__name").textContent + " " + el.querySelector(".chips").textContent);

pasangFilter("cariHashtag", "formCariHashtag", ".tag", "kosongHashtag",
  (el) => el.querySelector(".tag__name").textContent);

// Kalau gambar gagal dimuat (path salah / file belum ada), sembunyikan ikon "gambar rusak"
// supaya kotaknya tetap rapi dengan warna latar. Cek path di komunitas.js & komunitas.html.
function sembunyikanGambarRusak(img) {
  img.style.visibility = "hidden";
}
document.querySelectorAll("img").forEach((img) => {
  if (img.complete && img.naturalWidth === 0) sembunyikanGambarRusak(img);
  img.addEventListener("error", () => sembunyikanGambarRusak(img));
  img.addEventListener("load", () => { img.style.visibility = ""; });
});