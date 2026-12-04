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

  // ---------- Utilitas ----------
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