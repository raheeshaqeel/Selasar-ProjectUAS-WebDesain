(function () {
  "use strict";

  // ---------- Data karya (gambar ada di artist-page/img/) ----------
  var ARTIST = {
    luninini_k: { nama: "Luninini", avatar: "img/avatar-luninini.jpg", link: "artist-page.html#profil-artist" },
    jaetheblack: { nama: "Jae", avatar: "img/avatar-jaetheblack.jpg", link: "#jaetheblack" },
    pie__art: { nama: "Pie Art", avatar: "img/avatar-pieart.jpg", link: "#pie__art" },
    arthelia__: { nama: "Arthelia", avatar: "img/avatar-arthelia.jpg", link: "#arthelia__" },
  };

  var KARYA = {
    niki: {
      judul: "니키 (Niki)",
      gambar: "img/karya-niki.jpg",
      alt: "Ilustrasi monokrom pria berambut undercut dengan setelan hitam",
      artist: "luninini_k",
      kategori: "Ilustrasi",
      tanggal: "2026-10-24",
      suka: 128,
      deskripsi:
        "Potret ganda monokrom: tampak belakang dan tampak depan dalam satu bingkai. Dibuat dengan kuas tinta digital, aksen kilau bintang, dan bros kristal salju sebagai detail utama.",
    },
    "ikan-kota": {
      judul: "Akuarium Kota",
      gambar: "img/karya-ikan-kota.jpg",
      alt: "Lukisan digital perempuan berambut hitam dengan ikan raksasa di atas kota",
      artist: "jaetheblack",
      kategori: "Lukisan",
      tanggal: "2026-11-15",
      suka: 342,
      deskripsi:
        "Lukisan digital tentang kota yang terasa seperti akuarium raksasa. Panel kecil di sekitar figur memperbesar detail sisik dan tatapan mata.",
    },
    "potret-tinta": {
      judul: "Bulu & Tinta",
      gambar: "img/karya-potret-tinta.jpg",
      alt: "Sketsa tinta perempuan berambut hitam panjang dengan kerah bulu",
      artist: "pie__art",
      kategori: "Ilustrasi",
      tanggal: "2026-11-02",
      suka: 215,
      deskripsi:
        "Studi karakter dengan garis tinta kering dan sapuan cat tipis. Fokus pada ekspresi lirikan mata dan tekstur kerah bulu.",
    },
    dedaunan: {
      judul: "Di Balik Daun",
      gambar: "img/karya-dedaunan.jpg",
      alt: "Lukisan digital potret perempuan di balik dedaunan kuning hijau",
      artist: "arthelia__",
      kategori: "Lukisan",
      tanggal: "2026-11-20",
      suka: 189,
      deskripsi:
        "Potret yang bersembunyi di antara dedaunan musim panas. Palet kuning-hijau dengan tekstur kuas kasar untuk kesan cahaya yang tersaring.",
    },
    "kolase-pop": {
      judul: "Fancy Frequency",
      gambar: "img/karya-kolase-pop.jpg",
      alt: "Desain grafis kolase pop berwarna merah muda dan hijau",
      artist: "pie__art",
      kategori: "Desain Grafis",
      tanggal: "2026-11-28",
      suka: 276,
      deskripsi:
        "Poster kolase bergaya pop dengan tipografi berulang, efek halftone, dan elemen bintang. Eksperimen warna merah muda dan hijau neon.",
    },
  };

  var KOMENTAR_CONTOH = [
    { user: "arthelia__", avatar: "img/avatar-arthelia.jpg", teks: "Komposisinya rapi banget, detail kecilnya bikin betah lihat lama-lama.", waktu: "2 hari lalu" },
    { user: "pie__art", avatar: "img/avatar-pieart.jpg", teks: "Permainan warnanya halus sekali. Ditunggu karya berikutnya!", waktu: "1 hari lalu" },
  ];

  function simpan(key, val) {
    try { localStorage.setItem("selasar-artist:" + key, val ? "1" : "0"); } catch (e) {}
  }
  function baca(key) {
    try { return localStorage.getItem("selasar-artist:" + key) === "1"; } catch (e) { return false; }
  }
  function angka(n) {
    return n.toLocaleString("id-ID");
  }
  function formatTanggal(iso) {
    var d = new Date(iso + "T00:00:00");
    return d.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
  }

   var toastTimer;
  function toast(pesan) {
    var el = document.querySelector(".toast");
    if (!el) {
      el = document.createElement("div");
      el.className = "toast";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
    }
    // Saat pop-up terbuka, toast harus berada di dalamnya agar terlihat
    var host = document.querySelector("dialog[open]") || document.body;
    if (el.parentNode !== host) host.appendChild(el);
    el.textContent = pesan;
    el.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("is-show"); }, 2000);
  }

  // ---------- Filter kategori lewat chip di bawah search bar ----------
  // Klik chip = tampilkan kategori itu. Klik chip yang sama lagi = tampilkan semua.
  var chips = document.querySelectorAll(".category-bar .chip[data-filter]");
  var kartu = document.querySelectorAll(".gallery-grid article");
  var kosong = document.querySelector(".gallery-empty");
  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      var aktif = !chip.classList.contains("active");
      chips.forEach(function (c) {
        c.classList.remove("active");
        c.setAttribute("aria-pressed", "false");
      });
      if (aktif) {
        chip.classList.add("active");
        chip.setAttribute("aria-pressed", "true");
      }
      var f = aktif ? chip.dataset.filter : "semua";
      var tampil = 0;
      kartu.forEach(function (k) {
        var cocok = f === "semua" || k.dataset.kategori === f;
        k.hidden = !cocok;
        if (cocok) tampil++;
      });
      if (kosong) kosong.hidden = tampil > 0;
    });
  });

  // ---------- Menu titik tiga di kartu ----------
  function tutupMenu() {
    document.querySelectorAll(".card-menu").forEach(function (m) { m.hidden = true; });
    document.querySelectorAll(".card-menu-btn").forEach(function (b) { b.setAttribute("aria-expanded", "false"); });
  }
  document.querySelectorAll(".card-menu-btn").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      var menu = btn.nextElementSibling;
      var buka = menu.hidden;
      tutupMenu();
      menu.hidden = !buka;
      btn.setAttribute("aria-expanded", buka ? "true" : "false");
    });
  });
  document.querySelectorAll(".card-menu [data-menu]").forEach(function (item) {
    item.addEventListener("click", function (e) {
      e.stopPropagation();
      var id = item.closest("article").dataset.karya;
      if (item.dataset.menu === "simpan") {
        var on = !baca("bookmark-" + id);
        simpan("bookmark-" + id, on);
        toast(on ? "Karya disimpan" : "Dihapus dari simpanan");
      } else {
        salinTautan(new URL("artist-page-detail.html?karya=" + id, location.href).href);
      }
      tutupMenu();
    });
  });
  document.addEventListener("click", function () { tutupMenu(); });
   function salinTautan(url) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(url).then(
        function () { toast("Tautan karya disalin"); },
        function () { toast("Tautan tidak dapat disalin"); }
      );
    } else {
      toast("Salin tautan dari address bar browser");
    }
  }

  // ---------- Tombol Follow ----------
  function aturFollow(btn, aktif) {
    btn.setAttribute("aria-pressed", aktif ? "true" : "false");
    btn.textContent = aktif ? "Following" : "Follow";
  }
  function pasangFollow() {
    document.querySelectorAll("[data-follow]").forEach(function (btn) {
      var user = btn.dataset.follow;
      aturFollow(btn, baca("follow-" + user));
      updatePengikut(btn);
      if (btn.dataset.bound) return;
      btn.dataset.bound = "1";
      btn.addEventListener("click", function () {
        var u = btn.dataset.follow;
        var aktif = btn.getAttribute("aria-pressed") !== "true";
        aturFollow(btn, aktif);
        simpan("follow-" + u, aktif);
        updatePengikut(btn);
        toast(aktif ? "Kamu mengikuti @" + u : "Berhenti mengikuti @" + u);
      });
    });
  }
  function updatePengikut(btn) {
    var profil = btn.closest(".artist-profile");
    var el = profil && profil.querySelector("[data-follower-count]");
    if (!el) return;
    var dasar = parseInt(el.dataset.followerCount, 10) || 0;
    el.textContent = angka(dasar + (btn.getAttribute("aria-pressed") === "true" ? 1 : 0));
  }

  // ---------- Muat lebih banyak ----------
  var muat = document.querySelector('section[aria-label="Navigasi Halaman"] button');
  if (muat) {
    muat.addEventListener("click", function () {
      muat.textContent = "Semua karya sudah ditampilkan";
      muat.disabled = true;
    });
  }

  // ---------- Halaman detail ----------
  var gambar = document.querySelector("[data-karya-gambar]");
  if (gambar) {
    var params = new URLSearchParams(location.search);
    var id = params.get("karya");
    if (!KARYA[id]) id = "niki";
    var k = KARYA[id];
    var a = ARTIST[k.artist];

    // Isi data karya
    gambar.src = k.gambar;
    gambar.alt = k.alt;
    document.title = k.judul + " - Artist Page";
    document.querySelector("[data-karya-judul]").textContent = k.judul;
    document.querySelector("[data-karya-kategori]").textContent = k.kategori;
    document.querySelector("[data-karya-deskripsi]").textContent = k.deskripsi;
    var tgl = document.querySelector("[data-karya-tanggal]");
    tgl.dateTime = k.tanggal;
    tgl.textContent = formatTanggal(k.tanggal);

    // Info artist
    document.querySelector("[data-artist-avatar]").src = a.avatar;
    document.querySelector("[data-artist-nama]").textContent = a.nama;
    document.querySelector("[data-artist-username]").textContent = "@" + k.artist;
    document.querySelector("[data-artist-link]").href = a.link;
    document.querySelector(".artist-mini [data-follow]").dataset.follow = k.artist;
 // Info artist
    document.querySelector("[data-artist-avatar]").src = a.avatar;
    document.querySelector("[data-artist-nama]").textContent = a.nama;
    document.querySelector("[data-artist-username]").textContent = "@" + k.artist;
    document.querySelector("[data-artist-link]").href = a.link;
    document.querySelector(".artist-mini [data-follow]").dataset.follow = k.artist;

    // Karya lainnya (semua karya selain yang sedang dibuka)
    var daftar = document.querySelector("[data-karya-lainnya]");
    if (daftar) {
      daftar.innerHTML = "";
      Object.keys(KARYA).forEach(function (key) {
        if (key === id) return;
        var x = KARYA[key];
        var li = document.createElement("li");
        var link = document.createElement("a");
        link.href = "artist-page-detail.html?karya=" + key;
        var img = document.createElement("img");
        img.src = x.gambar;
        img.alt = "Thumbnail " + x.judul;
        img.loading = "lazy";
        var cap = document.createElement("span");
        cap.className = "lainnya-caption";
        var strong = document.createElement("strong");
        strong.textContent = x.judul;
        cap.appendChild(strong);
        cap.appendChild(document.createTextNode(" @" + x.artist));
        link.appendChild(img);
        link.appendChild(cap);
        li.appendChild(link);
        daftar.appendChild(li);
      });
   // Suka
    var like = document.querySelector("[data-like]");
    var likeCount = document.querySelector("[data-like-count]");
    function aturLike(on) {
      like.setAttribute("aria-pressed", on ? "true" : "false");
      like.title = on ? "Batal suka" : "Suka";
      likeCount.textContent = angka(k.suka + (on ? 1 : 0));
    }
    aturLike(baca("like-" + id));
    like.addEventListener("click", function () {
      var on = like.getAttribute("aria-pressed") !== "true";
      aturLike(on);
      simpan("like-" + id, on);
    });

    // Simpan (bookmark)
    var bm = document.querySelector("[data-bookmark]");
    var bmLabel = document.querySelector("[data-bookmark-label]");
    function aturBookmark(on) {
      bm.setAttribute("aria-pressed", on ? "true" : "false");
      bmLabel.textContent = on ? "Tersimpan" : "Simpan";
    }
    aturBookmark(baca("bookmark-" + id));
    bm.addEventListener("click", function () {
      var on = bm.getAttribute("aria-pressed") !== "true";
      aturBookmark(on);
      simpan("bookmark-" + id, on);
      toast(on ? "Karya disimpan" : "Dihapus dari simpanan");
    });

    // Bagikan: salin tautan
    var share = document.querySelector("[data-share]");
    share.addEventListener("click", function () { salinTautan(location.href); });

    // Komentar
    var textarea = document.getElementById("komentarInput");
    var tombolKomentar = document.querySelector("[data-focus-komentar]");
    if (tombolKomentar && textarea) {
      tombolKomentar.addEventListener("click", function () { textarea.focus(); });
    }