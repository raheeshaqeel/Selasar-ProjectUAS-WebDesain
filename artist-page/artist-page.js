(function () {
  "use strict";

  // =====================================================================
  // DATA (gambar ada di artist-page/img/)
  // =====================================================================
  var ARTIST = {
    luninini_k: { nama: "Luninini", avatar: "img/avatar-luninini.jpg" },
    jaetheblack: { nama: "Jae", avatar: "img/avatar-jaetheblack.jpg" },
    pie__art: { nama: "Pie Art", avatar: "img/avatar-pieart.jpg" },
    arthelia__: { nama: "Arthelia", avatar: "img/avatar-arthelia.jpg" },
  };

  // Tambahkan "galeri: ['img/a.jpg', 'img/b.jpg']" pada karya yang punya
  // lebih dari satu gambar; titik-titik (slide) di pop-up akan muncul otomatis.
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

  // Komentar contoh yang tampil di setiap karya
  var KOMENTAR_CONTOH = [
    { id: "c1", user: "arthelia__", avatar: "img/avatar-arthelia.jpg", teks: "Komposisinya rapi banget, detail kecilnya bikin betah lihat lama-lama.", waktu: "2 hari", suka: 3 },
    { id: "c2", user: "pie__art", avatar: "img/avatar-pieart.jpg", teks: "Permainan warnanya halus sekali. Ditunggu karya berikutnya!", waktu: "1 hari", suka: 1 },
  ];

  // Pengguna yang sedang login (dipakai saat menulis komentar)
  var SAYA = { user: "kamu", avatar: "img/avatar.png" };

  var EMOJI = ["😍", "🔥", "👏", "✨", "😭", "🙌", "💯", "🎨"];

  // =====================================================================
  // FUNGSI BANTU
  // =====================================================================
  // Menyimpan status (like, simpan, follow) di localStorage
  function simpan(key, val) {
    try { localStorage.setItem("selasar-artist:" + key, val ? "1" : "0"); } catch (e) {}
  }
  function baca(key) {
    try { return localStorage.getItem("selasar-artist:" + key) === "1"; } catch (e) { return false; }
  }
  // Menyimpan data berbentuk daftar (komentar baru)
  function simpanData(key, data) {
    try { localStorage.setItem("selasar-artist:" + key, JSON.stringify(data)); } catch (e) {}
  }
  function bacaData(key) {
    try { return JSON.parse(localStorage.getItem("selasar-artist:" + key)) || []; } catch (e) { return []; }
  }
  function angka(n) {
    return n.toLocaleString("id-ID");
  }
  function formatTanggal(iso) {
    var d = new Date(iso + "T00:00:00");
    return d.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
  }
  // "2026-10-24" -> "6 mgg" (berapa lama sejak dipublikasikan)
  function waktuRelatif(iso) {
    var hari = Math.floor((Date.now() - new Date(iso + "T00:00:00").getTime()) / 86400000);
    if (hari < 1) return "Hari ini";
    if (hari < 7) return hari + " hari";
    return Math.floor(hari / 7) + " mgg";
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

  function linkKarya(id) {
    return new URL("artist-page.html?karya=" + id, location.href).href;
  }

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

  // =====================================================================
  // GALERI: filter kategori
  // Klik chip = tampilkan kategori itu. Klik chip yang sama lagi = tampilkan semua.
  // =====================================================================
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

  // =====================================================================
  // Menu titik tiga (di kartu galeri dan di pop-up)
  // =====================================================================
  function tutupMenu() {
    document.querySelectorAll(".card-menu").forEach(function (m) { m.hidden = true; });
    document.querySelectorAll(".card-menu-btn, .modal-more-btn").forEach(function (b) { b.setAttribute("aria-expanded", "false"); });
    var emoji = document.querySelector(".emoji-list");
    if (emoji) emoji.hidden = true;
  }
  document.querySelectorAll(".card-menu-btn, .modal-more-btn").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      var menu = btn.nextElementSibling;
      var buka = menu.hidden;
      tutupMenu();
      menu.hidden = !buka;
      btn.setAttribute("aria-expanded", buka ? "true" : "false");
    });
  });
  document.querySelectorAll(".gallery-grid .card-menu [data-menu]").forEach(function (item) {
    item.addEventListener("click", function (e) {
      e.stopPropagation();
      var id = item.closest("article").dataset.karya;
      if (item.dataset.menu === "simpan") {
        var on = !baca("bookmark-" + id);
        simpan("bookmark-" + id, on);
        toast(on ? "Karya disimpan" : "Dihapus dari simpanan");
      } else {
        salinTautan(linkKarya(id));
      }
      tutupMenu();
    });
  });
  document.addEventListener("click", tutupMenu);

  // =====================================================================
  // Tombol "Muat Lebih Banyak"
  // =====================================================================
  var muat = document.querySelector('section[aria-label="Navigasi Halaman"] button');
  if (muat) {
    muat.addEventListener("click", function () {
      muat.textContent = "Semua karya sudah ditampilkan";
      muat.disabled = true;
    });
  }

  // =====================================================================
  // POP-UP DETAIL KARYA
  // =====================================================================
  var modal = document.querySelector(".karya-modal");
  if (!modal) return;

  var el = {
    gambar: modal.querySelector("[data-m-gambar]"),
    dots: modal.querySelector("[data-m-dots]"),
    avatar: modal.querySelector("[data-m-avatar]"),
    username: modal.querySelector("[data-m-username]"),
    komentar: modal.querySelector("[data-m-komentar]"),
    scroll: modal.querySelector(".modal-scroll"),
    like: modal.querySelector("[data-m-like]"),
    jumlahSuka: modal.querySelector("[data-m-jumlah-suka]"),
    bookmark: modal.querySelector("[data-m-bookmark]"),
    share: modal.querySelector("[data-m-share]"),
    fokus: modal.querySelector("[data-m-fokus]"),
    tanggal: modal.querySelector("[data-m-tanggal]"),
    follow: modal.querySelector("[data-m-follow]"),
    salin: modal.querySelector("[data-m-salin]"),
    form: modal.querySelector(".modal-form"),
    input: modal.querySelector("#modalKomentar"),
    emojiBtn: modal.querySelector(".modal-emoji-btn"),
    emojiList: modal.querySelector(".emoji-list"),
  };

  var idAktif = null;

  // Membuat satu baris komentar (avatar, nama, teks, waktu, suka, balas, hati)
  function buatKomentar(data, opsi) {
    var art = document.createElement("article");
    if (opsi.caption) art.className = "is-caption";

    var img = document.createElement("img");
    img.src = data.avatar;
    img.alt = "";
    art.appendChild(img);

    var isi = document.createElement("div");
    isi.className = "komentar-isi";
    var p = document.createElement("p");
    var nama = document.createElement("strong");
    nama.textContent = data.user;
    p.appendChild(nama);
    if (opsi.judul) {
      var judul = document.createElement("span");
      judul.className = "modal-judul";
      judul.textContent = opsi.judul;
      p.appendChild(judul);
    } else {
      p.appendChild(document.createTextNode(" " + data.teks));
    }
    isi.appendChild(p);

    if (opsi.caption) {
      var desk = document.createElement("p");
      desk.className = "komentar-desk";
      desk.textContent = data.teks;
      isi.appendChild(desk);
    }

    var meta = document.createElement("small");
    meta.appendChild(document.createTextNode(data.waktu));
    isi.appendChild(meta);
    art.appendChild(isi);

    // Tombol suka komentar + "Balas" (bukan untuk deskripsi karya)
    if (!opsi.caption) {
      var kunci = "suka-komentar-" + idAktif + "-" + data.id;
      var jumlah = document.createElement("span");
      var balas = document.createElement("button");
      balas.type = "button";
      balas.className = "komentar-balas";
      balas.textContent = "Balas";
      balas.addEventListener("click", function () {
        el.input.value = "@" + data.user + " ";
        el.input.focus();
      });
      meta.appendChild(jumlah);
      meta.appendChild(balas);

      var hati = document.createElement("button");
      hati.type = "button";
      hati.className = "komentar-hati";
      hati.setAttribute("aria-label", "Suka komentar");
      hati.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/></svg>';
      var aturHati = function (on) {
        hati.setAttribute("aria-pressed", on ? "true" : "false");
        var total = (data.suka || 0) + (on ? 1 : 0);
        jumlah.textContent = total > 0 ? total + " suka" : "";
      };
      aturHati(baca(kunci));
      hati.addEventListener("click", function () {
        var on = hati.getAttribute("aria-pressed") !== "true";
        aturHati(on);
        simpan(kunci, on);
      });
      art.appendChild(hati);
    }
    return art;
  }

  function tampilkanKomentar(k, a) {
    el.komentar.innerHTML = "";
    // Deskripsi karya tampil sebagai "komentar" pertama dari artist
    el.komentar.appendChild(
      buatKomentar({ user: k.artist, avatar: a.avatar, teks: k.deskripsi, waktu: waktuRelatif(k.tanggal) }, { caption: true, judul: k.judul })
    );
    KOMENTAR_CONTOH.concat(bacaData("komentar-" + idAktif)).forEach(function (c) {
      el.komentar.appendChild(buatKomentar(c, {}));
    });
  }

  // Gambar + titik slide (jika karya punya lebih dari satu gambar)
  function tampilkanGambar(k, index) {
    var daftar = k.galeri || [k.gambar];
    el.gambar.src = daftar[index];
    el.gambar.alt = k.alt;
    el.dots.innerHTML = "";
    el.dots.hidden = daftar.length < 2;
    daftar.forEach(function (_, i) {
      var dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("aria-label", "Gambar " + (i + 1));
      if (i === index) dot.setAttribute("aria-current", "true");
      dot.addEventListener("click", function () { tampilkanGambar(k, i); });
      el.dots.appendChild(dot);
    });
  }

  function aturLike(on) {
    el.like.setAttribute("aria-pressed", on ? "true" : "false");
    el.jumlahSuka.textContent = angka(KARYA[idAktif].suka + (on ? 1 : 0));
  }
  function aturBookmark(on) {
    el.bookmark.setAttribute("aria-pressed", on ? "true" : "false");
  }
  function aturFollow(on) {
    el.follow.textContent = (on ? "Berhenti mengikuti @" : "Follow @") + KARYA[idAktif].artist;
  }

  function bukaKarya(id) {
    var k = KARYA[id];
    if (!k) return;
    var a = ARTIST[k.artist];
    idAktif = id;

    tampilkanGambar(k, 0);
    el.avatar.src = a.avatar;
    el.avatar.alt = "Foto profil " + k.artist;
    el.username.textContent = k.artist;
    el.tanggal.dateTime = k.tanggal;
    el.tanggal.textContent = formatTanggal(k.tanggal);
    aturLike(baca("like-" + id));
    aturBookmark(baca("bookmark-" + id));
    aturFollow(baca("follow-" + k.artist));
    tampilkanKomentar(k, a);
    el.input.value = "";
    el.scroll.scrollTop = 0;

    // Alamat halaman ikut berubah, jadi tautannya bisa dibagikan
    history.replaceState(null, "", "?karya=" + id);
    document.title = k.judul + " - Artist Page";

    if (!modal.open) modal.showModal();
    document.body.classList.add("modal-terbuka");
  }

  // Klik karya di galeri -> buka pop-up (bukan pindah halaman)
  document.querySelectorAll("[data-buka-karya]").forEach(function (link) {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      bukaKarya(link.dataset.bukaKarya);
    });
  });

  // Menutup pop-up: tombol X, klik area gelap di luar, atau tombol Esc
  modal.querySelector("[data-tutup-modal]").addEventListener("click", function () { modal.close(); });
  modal.addEventListener("click", function (e) {
    if (e.target === modal) modal.close();
  });
  modal.addEventListener("close", function () {
    document.body.classList.remove("modal-terbuka");
    history.replaceState(null, "", location.pathname);
    document.title = "Artist Page";
    tutupMenu();
  });

  // Tombol aksi
  el.like.addEventListener("click", function () {
    var on = el.like.getAttribute("aria-pressed") !== "true";
    aturLike(on);
    simpan("like-" + idAktif, on);
  });
  el.bookmark.addEventListener("click", function () {
    var on = el.bookmark.getAttribute("aria-pressed") !== "true";
    aturBookmark(on);
    simpan("bookmark-" + idAktif, on);
    toast(on ? "Karya disimpan" : "Dihapus dari simpanan");
  });
  el.share.addEventListener("click", function () { salinTautan(linkKarya(idAktif)); });
  el.salin.addEventListener("click", function () { salinTautan(linkKarya(idAktif)); tutupMenu(); });
  el.fokus.addEventListener("click", function () { el.input.focus(); });
  el.follow.addEventListener("click", function () {
    var user = KARYA[idAktif].artist;
    var on = !baca("follow-" + user);
    simpan("follow-" + user, on);
    aturFollow(on);
    toast(on ? "Kamu mengikuti @" + user : "Berhenti mengikuti @" + user);
    tutupMenu();
  });

  // Emoji
  EMOJI.forEach(function (em) {
    var b = document.createElement("button");
    b.type = "button";
    b.textContent = em;
    b.addEventListener("click", function (e) {
      e.stopPropagation();
      el.input.value += em;
      el.input.focus();
    });
    el.emojiList.appendChild(b);
  });
  el.emojiBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    var buka = el.emojiList.hidden;
    tutupMenu();
    el.emojiList.hidden = !buka;
    el.emojiBtn.setAttribute("aria-expanded", buka ? "true" : "false");
  });

  // Kirim komentar baru (disimpan di browser)
  el.form.addEventListener("submit", function (e) {
    e.preventDefault();
    var teks = el.input.value.trim();
    if (!teks) return;
    var baru = { id: "u" + Date.now(), user: SAYA.user, avatar: SAYA.avatar, teks: teks, waktu: "Baru saja", suka: 0 };
    var daftar = bacaData("komentar-" + idAktif);
    daftar.push(baru);
    simpanData("komentar-" + idAktif, daftar);
    el.komentar.appendChild(buatKomentar(baru, {}));
    el.input.value = "";
    el.scroll.scrollTop = el.scroll.scrollHeight;
    tutupMenu();
  });

  // Jika halaman dibuka dari tautan "?karya=...", langsung tampilkan pop-up-nya
  var idDariUrl = new URLSearchParams(location.search).get("karya");
  if (idDariUrl && KARYA[idDariUrl]) bukaKarya(idDariUrl);
})();