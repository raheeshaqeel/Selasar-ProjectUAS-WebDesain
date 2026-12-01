# Selasar – Project UAS Web Desain

Buka `index.html` (akan otomatis menuju landing page).

## Alur halaman

```
landing-page ──► sign-in-page ◄──► register-page
                     │ (Masuk)         (Daftar ──► sign-in-page)
                     ▼
               choose-roles/choose-role ──► warga.html / kreator.html (pilih minat)
                                                   │ (Selanjutnya)
                                                   ▼
                                           home-page/index.html ──► detail-event
                                              │ (avatar)
                                              ▼
                         profile/profil-warga ◄──► profile/profil-kreator
                                              │ (sidebar)
                                              ▼
                              artist-page ──► artist-page-detail
```

## Struktur folder

```
index.html                  pintu masuk (redirect ke landing page)
aset/                       aset bersama (font, logo, ikon, js); gambar tiap halaman ada di folder halamannya
  fonts/                    Koolegant.ttf
  icon-navbar/              ikon sidebar + logo kecil
  logo/                     logo besar
  css/                      sidebar.css (navbar samping) & topbar.css (search bar, filter kategori, menu profil)
  js/                       form-redirect.js, peran.js
landing-page/
sign-in-page/
register-page/
choose-roles/               choose-role, warga, kreator (+ minat.js)
home-page/                  index.html (beranda) + detail-event/
profile/                    profil-warga, profil-kreator
artist-page/                artist-page, artist-page-detail
```

Aturan: nama file & folder huruf kecil dengan tanda `-`; path selalu relatif
(`../aset/...`), bukan `/aset/...`, supaya jalan saat dibuka langsung maupun di GitHub Pages.
