# 📖 BAQI — Memahami Ilmu Secara Interaktif

**BAQI** adalah aplikasi pembelajaran mobile berbasis **React Native** yang menyajikan kurikulum interaktif **Memahami Al-Quran** serta **Ilmu Perminyakan** (Petrofisika, Chemical Enhanced Oil Recovery/CEOR, Migas Non-Konvensional/MNK, serta Stimulasi Sumur dan Pengasaman). Materi menyediakan dokumen, menu video dengan penanda ketersediaan, dan ujian berjenjang—dari kuis per materi, ujian per pelajaran, hingga ujian akhir bab—lengkap dengan peringkat dan grup belajar.

> Rilis Android terbaru (APK): <https://github.com/yuwanch3/baqi/releases>

---

## ✨ Fitur Unggulan

- **📚 Dua Kurikulum dalam Satu Aplikasi**
  - **Memahami Al-Quran** — belajar Al-Quran dengan materi, latihan, dan ujian per pelajaran.
  - **Memahami Ilmu Perminyakan** — Petrofisika & Chemical EOR: 12 bab, 36 sub-bab, 72 materi, dan **960 soal**.
  - **Migas Non-Konvensional** — 8 bab, 24 sublevel, 48 materi dari dua buku sumber, dan **880 soal bilingual**.
  - **Stimulasi Sumur dan Pengasaman** — 4 bab, 17 sublevel, 37 materi dari buku *Pengasaman Sumur Minyak*, dan **555 soal bilingual berbasis sumber**.
- **🎬 Belajar Multi-Modal** — setiap materi memiliki menu **Tonton**, **Baca**, dan **Unduh**; halaman Tonton menyediakan pilihan video **Indonesia / English** bila keduanya tersedia, dan materi tanpa video menampilkan status bahwa video belum tersedia.
- **📝 Ujian Berjenjang**
  - Menu **Ujian** terpusat: pilih **Memahami Al-Quran / Petrofisika / Chemical EOR / Migas Non-Konvensional / Stimulasi Sumur dan Pengasaman**, lalu pilih ujiannya.
  - Kuis per materi (5 soal)
  - Ujian Pelajaran per sub-bab (10 soal)
  - Ujian akhir bab tiga sesi: Inisialisasi (10), Final Test (20), dan Final Advanced (20)
  - Mendukung `option`, `multi`, `drag`, dan `yesorno`, dengan posisi kunci jawaban diacak merata agar tidak bisa ditebak.
- **🏆 Ranking** — satu halaman ranking dengan tab **Semua**, **Qur'an**, **Petrofisika**, **CEOR**, **MNK**, dan **Pengasaman**.
- **👥 Grup Belajar** — buat dan ikuti grup, tambah atau keluarkan anggota, ubah nama/password grup, transfer admin saat admin keluar, serta lihat ranking anggota aktif.
- **🌐 Multi-Bahasa** — antarmuka Bahasa Indonesia & English (React i18next).
  - Halaman Tonton mengingat pilihan bahasa video dan otomatis memakai versi yang tersedia; batch awal menyediakan 25 video Indonesia materi Qur'an.
- **👤 Akun & Autentikasi** — login/register, Google & Facebook sign-in, dan profil pengguna.
- **🔄 Data Terpusat** — identitas, profil, kemajuan, ranking, hasil ujian, grup, dan resume Native menggunakan API pusat yang sama dengan PWA; sesi Android disimpan terenkripsi melalui Android Keystore.

---

## 🧰 Teknologi yang Digunakan

| Lapisan | Teknologi |
|---|---|
| Framework | **React Native 0.65.1** (Android + iOS) |
| Navigasi | React Navigation (stack) |
| Bahasa Utama | JavaScript (ES6+) |
| State/Storage | React Hooks + AsyncStorage |
| HTTP Client | Axios |
| Internasionalisasi | react-i18next (id / en) |
| Auth | Firebase Authentication, Google Sign-In, Facebook SDK |
| Komponen UI | react-native-paper, react-native-vector-icons, react-native-linear-gradient |
| Backend/API | REST API PHP + MySQL (server `baqi.jannahku.com`) |
| CI/CD | GitHub Actions (build otomatis APK release per commit/tag) |

---

## 📂 Struktur Folder Project

```
baqi/
├─ App/                        # Kode utama aplikasi React Native
│  ├─ Assets/                  # Logo, ikon menu (termasuk ikon Petrofisika & CEOR)
│  ├─ Components/              # Komponen UI kecil yang dipakai ulang
│  ├─ Configs/                 # Konfigurasi koneksi server/API (apikey)
│  ├─ Containers/              # Layar (screen) aplikasi
│  │  ├─ Home/                 # Menu utama (Beranda) & progres
│  │  ├─ UnderstandQuran/      # Kurikulum Memahami Qur'an
│  │  ├─ Petrofisika/          # Pemilih materi Petrofisika, CEOR & MNK
│  │  ├─ PetroLevel/           # Daftar bab ilmu perminyakan
│  │  ├─ SubLevel/             # Sub-bab dari sebuah bab
│  │  ├─ Materi/               # Detail materi (Tonton, Baca, Unduh, Ujian)
│  │  ├─ ExamMenu/             # Halaman Ujian — pilih Qur'an / Petrofisika / CEOR / MNK
│  │  ├─ HomeExam/             # Daftar Level 1–5 (ujian Qur'an)
│  │  ├─ ExamPetro/            # Daftar bab ujian ilmu perminyakan
│  │  ├─ Exam/                 # Ujian kuis materi
│  │  ├─ FinalExam/            # Ujian Pelajaran & Final Test bab
│  │  ├─ Rangking/             # Peringkat belajar
│  │  ├─ Group/                # Grup belajar
│  │  └─ ...                   # Login, Register, Watch, Read, Download, dll.
│  ├─ Helper/                  # Fungsi bantu
│  ├─ Navigations/             # Registrasi navigasi layar (AppNavigator)
│  └─ Translate/               # File terjemahan id/ & en/ (react-i18next)
├─ android/                    # Proyek Android (Gradle)
│  └─ app/build.gradle         # Versi aplikasi (versionMajor/Minor/Patch)
├─ ios/                        # Proyek iOS
├─ .github/workflows/          # GitHub Actions (build-apk.yml → build APK release)
├─ CHANGELOG.md                # Daftar perubahan versi
└─ package.json                # Dependensi & skrip npm
```

---

## 🚀 Cara Menjalankan (Development)

> Prasyarat: Node.js, npm, React Native CLI environment, Android SDK / Xcode.

```bash
# 1. Install dependensi
npm install --legacy-peer-deps   # atau: npm ci --legacy-peer-deps

# 2. Jalankan Metro bundler
npm start

# 3. Jalankan aplikasi (terminal lain)
npm run android   # atau: npm run ios
```

### Build APK Release Lokal

```bash
cd android
./gradlew assembleRelease
# Hasil: android/app/build/outputs/apk/release/app-release.apk
```

> ⚠️ Proyek dikonfigurasi untuk React Native 0.65; beberapa skrip penting di CI menggunakan `NODE_OPTIONS=--openssl-legacy-provider` untuk kompatibilitas OpenSSL 3.

---

## 📦 Versi & Rilis

Versi aplikasi diatur di `android/app/build.gradle` (`ext.versionMajor/Minor/Patch`, misal `0.4.1`).

Proses rilis otomatis via **GitHub Actions** (`.github/workflows/build-apk.yml`):

- **Push ke `main`** → build APK dan diunggah ke release `dev` (build otomatis terbaru).
- **Push tag `v*`** (misal `v0.4.1`) → build APK dan dibuatkan **release ber-version baru** yang tidak menimpa rilis sebelumnya.

```bash
git tag v0.4.1 && git push origin v0.4.1
```

Lihat riwayat lengkap di [CHANGELOG.md](./CHANGELOG.md).

---

## 📜 Changelog

### v1.0.0 — Sinkronisasi Native dan PWA
- Memperbaiki force close halaman Kemajuan saat kartu riwayat hasil migrasi ditampilkan dengan menghapus animasi native yang dibuat berulang saat render.
- Menyatukan akun, profil, avatar, kemajuan, ranking, hasil ujian, grup, dan resume melalui API pusat PWA.
- Menambahkan sesi Native berbasis Bearer/refresh token dengan penyimpanan terenkripsi Android Keystore dan fallback memory-only.
- Mempercepat halaman Kemajuan dengan satu request, cache tampilan, dan refresh di background.
- Memigrasikan riwayat skor, ranking grup, dan resume legacy yang memiliki pasangan akun/kuis; data orphan dipertahankan dalam laporan karantina.
- Membalik urutan konten banner serta menyamakan warna kategori CEOR di Ranking menjadi cyan.
- Mengganti judul **Uji Sumur dan Pengasaman** menjadi **Stimulasi Sumur dan Pengasaman** dan menjaga judul kartu tetap satu baris.
- Menyelaraskan versi Android dan npm ke **1.0.0**.

### v0.9.1 — Konsistensi Warna & Multi-Tambah Anggota
- Menyamakan warna kartu bab, sublevel, dan ujian Pengasaman dengan pola warna kurikulum lainnya.
- Tampilan user terpilih di Tambah Anggota kini memiliki border hijau, latar hijau lembut, dan indikator pilihan di sisi kanan.
- Tambah Anggota mendukung pemilihan dan penambahan beberapa user sekaligus; hapus beberapa anggota tetap tersedia.
- Tombol Tambah Terpilih selalu terlihat di bagian bawah layar setelah user dipilih.
- Judul header halaman Quran mengikuti bahasa: Memahami Al-Qur'an (ID) dan Understand Qur'an (EN).

### v0.9.0 — Uji Sumur dan Pengasaman
- Menambahkan kategori **Uji Sumur dan Pengasaman** pada menu Ilmu Perminyakan dengan ikon khusus.
- Menambahkan 4 bab, 17 sublevel, dan 37 materi/PDF yang dipetakan dari buku *Pengasaman Sumur Minyak*.
- Menambahkan 555 soal bilingual berbasis sumber: 185 soal materi, 170 Ujian Pelajaran, 40 Inisialisasi, 80 Final Test, dan 80 Final Advanced.
- Posisi jawaban untuk 386 soal pilihan tunggal tersebar merata: A 97, B 97, C 96, dan D 96; opsi `multi` serta `drag` juga diacak tanpa mengubah kunci jawaban.
- Menu Ujian dan Ranking mendukung kategori Pengasaman, termasuk judul level, sublevel, dan materi dalam Bahasa Indonesia/English.
- Daftar kategori Ilmu Perminyakan dan Ujian dapat digulir agar tetap nyaman pada layar kecil.

### v0.8.2 — Pilihan Bahasa Video
- Halaman **Tonton** menyediakan pilihan video **Indonesia / English** dan mengingat pilihan pengguna.
- Pilihan awal mengikuti bahasa aplikasi serta otomatis memakai versi video yang tersedia.
- Tautan YouTube mendukung format `youtu.be`, `watch?v=`, `embed/`, `shorts/`, dan parameter tambahan.
- Opsi video yang belum tersedia dinonaktifkan dengan label **Segera hadir**; jika keduanya kosong, tampil pesan video belum tersedia.
- Batch awal menyediakan 25 video Indonesia materi Qur'an; materi lainnya tetap berstatus **Segera hadir**.
- Jarak player, pemilih bahasa video, dan deskripsi dirapikan agar konsisten di seluruh materi.

### v0.8.1 — Ujian MNK & Penyempurnaan Antarmuka
- Menambahkan 880 soal bilingual MNK: materi, Ujian Pelajaran, Inisialisasi, Final Test, dan Final Advanced.
- Posisi jawaban pilihan tunggal diacak merata pada A/B/C/D; opsi `multi` dan `drag` juga diacak tanpa mengubah kunci.
- Menu Ujian dan Ranking mendukung MNK.
- Judul bab, sublevel, materi, dan header ujian ilmu perminyakan tampil dalam English saat mode English aktif.
- Tombol **Tonton** tetap terlihat pada materi tanpa video dan menampilkan keterangan bahwa video belum tersedia.
- Memperbaiki lebar kartu Beranda serta konsistensi kartu dan header panjang.

### v0.7.0 — Pengelolaan Grup
- Anggota biasa dapat keluar dari grup melalui tombol pada baris akunnya sendiri.
- Admin dapat menambah anggota, mengganti nama/password grup, memilih beberapa anggota untuk dihapus, dan memilih admin pengganti sebelum keluar.
- Pemilihan admin pengganti memakai indikator hijau tanpa mencoret nama; pilihan hapus anggota tetap memakai penanda merah.
- Menu hamburger diperbaiki agar seluruh opsi admin terlihat dan dapat dipilih.
- Panel menu admin menyesuaikan lebar isi dan tetap rapi di dalam sudut panel.
- Ranking grup hanya menghitung user aktif yang masih menjadi anggota; poin berasal dari skor ujian yang diperoleh saat berada di grup.
- Label Beranda diperbarui menjadi **Memahami Al-Quran** dan **Memahami Ilmu Perminyakan** beserta terjemahan English.
- Tombol lanjut Ujian dan Final Exam tetap dekat dasar layar untuk konten pendek, sedangkan konten panjang tetap dapat di-scroll.
- Target drag memakai border kuning 3dp dan latar kuning transparan; gambar dekorasi bawah halaman ujian dihapus.
- Versi `package.json`, `package-lock.json`, dan APK Android kini sama-sama **0.7.0**.
- Backend menambahkan validasi admin dan transfer kepemilikan tanpa migrasi database.

### v0.6.6 — Perbaikan Anggota Grup
- Jumlah anggota grup hanya menghitung akun pengguna yang masih aktif.
- Badge **Admin** tampil di samping nama pembuat grup dan terlihat oleh semua anggota.
- Area target soal drag pada Ujian dan Final Exam dibuat lebih jelas dengan penanda kuning.
- Fitur lain tidak berubah.

### v0.6.5 — Ranking Gabungan
- Home hanya memiliki satu menu **Ranking**.
- Ranking keseluruhan dan per materi digabung ke satu halaman dengan tab **Semua / Qur'an / Petrofisika / CEOR**.
- Data per tab di-cache dalam memori, lengkap dengan loading, empty, error, dan tombol **Coba Lagi**.
- Label skor dan center crop foto profil diperbaiki; backend/database tidak berubah.
- Ukuran tombol **Ganti Bahasa / Change Language** di header Beranda kini konsisten pada kedua bahasa.

### v0.6.4 — Hotfix Ranking Umum
- Memperbaiki force-close pada **Ranking Umum** saat daftar memuat pengguna tanpa foto profil.
- Avatar kosong memakai aset profil bawaan dengan format yang benar; backend, database, dan Ranking Materi tidak berubah.

### v0.6.3 — Ranking Umum & Ranking Materi
- **Ranking Umum** — menu ranking lama tetap ada dengan judul "Ranking Umum" dan nomor peringkat pada daftar.
- **Ranking Materi (baru)** — kartu di Beranda dengan 3 tab: **Qur'an**, **Petrofisika**, **CEOR**; menampilkan skor & peringkat pengguna per kategori dan daftar Top 10.
- **Pembeda 3 besar** — peringkat 1/2/3 memakai warna emas, silver, dan perunggu.
- **Empty state** — kategori tanpa peserta menampilkan pesan "Belum ada peserta di kategori ini".
- **Backend** — endpoint skor menerima parameter `kategori` (`quran` / `petro` / `ceor`), tanpa perubahan struktur database.
- Ranking menghitung seluruh aktivitas (kuis materi + ujian pelajaran/grammer + final test) sesuai kategorinya.

### v0.6.2 — Perbaikan Branding & Terjemahan
- **Branding aplikasi** — ganti sebutan "Bahasa Qur'an" → "Ilmu" & "Bahasa Qur'an Interaktif" → "Memahami Ilmu Secara Interaktif" di seluruh UI (Splash Screen, Beranda, Menu).
- **Splash Screen deskripsi** (`baqi_desk`) kini "Memahami Ilmu Secara Interaktif" (ID) / "Understanding Knowledge Interactively" (EN).
- Judul aplikasi (`judulApp`) diubah ke "Mari Belajar Ilmu Dengan BaQi" (ID) / "Let's Learn Knowledge With BaQi" (EN).
- Menu utama "Memahami Qur'an" → "Memahami Ilmu" (ID) / "Understand Knowledge" (EN).
- Non-fungsional: tidak ada perubahan logika ujian, soal, atau data server.

### v0.6.1 — Perbaikan Ujian 3 Sesi (Petrofisika & CEOR)
- **Sesi 3 "Final Test Advanced" kosong** — diperbaiki (karakter non-ASCII → ASCII, API tidak lagi membalas body kosong).
- **Opsi jawaban `false`/kosong** — diperbaiki (panjang `serialize()` cocok lagi).
- **Jawaban benar tidak selalu di opsi A** — opsi `option`/`multi` diacak di data (teks jawaban tetap).
- **Soal `drag`** — jumlah pilihan = jumlah slot + 1 (ada pengecoh).
- **Soal lama Final Test Bab 2** (`FQT...0389`) yang opsi/jawabannya rusak ikut diperbaiki.
- **Judul header ujian panjang** turun ke baris baru (khusus layar ujian).
- **Pengaman opsi rusak** agar layar ujian tidak macet/force close.
- Non-Petro/CEOR **tidak berubah**.

### v0.6.0 — Ujian 3 Sesi (Petrofisika & CEOR)
- **Mekanisme ujian 3 sesi per bab** (khusus Petrofisika & CEOR):
  1. **Sesi 1 — Soal Inisialisasi** (10 soal: option 7, multi 1, drag 1, yesorno 1) — ambang lulus **8/10**
  2. **Sesi 2 — Final Test** (20 soal lama, tidak diubah) — ambang lulus **18/20**
  3. **Sesi 3 — Final Test Advanced** (20 soal baru: option 12, multi 4, drag 2, yesorno 2) — ambang lulus **18/20**
- **Alur lulus/gagal**: lulus → skor disimpan (`skors`, `excerpt` = sesi) → otomatis lanjut sesi berikutnya; gagal → modal **"Perbaiki soal yang salah, sebelum lanjut"** → ulang hanya soal yang salah sampai memenuhi ambang.
- **360 soal baru** (12 bab × 30 soal: 10 Inisialisasi + 20 Advanced) ditambahkan ke tabel `final_exam` (ID `FQT...0600`–`...0959`). Soal lama 20/bab dipakai apa adanya sebagai Sesi 2.
- **DB**: kolom `excerpt` varchar(15) → nama sesi pendek `Inisialisasi` / `Final Advanced`, label tampil penuh via app.
- **Non-Petro/CEOR** (Level 1–5, Grammer Test, Ujian Pelajaran) **tidak berubah** — alur baru hanya aktif dengan parameter `flow: 'petro3'`.

### v0.5.5 — Perbaikan hapus akun, tombol Masuk di Register & spinner Lupa Kata Sandi
- **Hapus akun**: setelah akun terhapus, data login di perangkat ikut dibersihkan (`AsyncStorage.clear()`) sebelum kembali ke halaman **Login**, sehingga membuka ulang aplikasi tidak lagi masuk ke Beranda dengan akun yang sudah tidak ada.
- **Register**: tombol **"Masuk"** kini membuka halaman Login (sebelumnya hanya memunculkan notifikasi "berhasil" palsu).
- **Lupa Kata Sandi**: loader tidak lagi menggantung tanpa pesan saat server membalas status lain — muncul pesan kesalahan umum (`err_data`) dan loader selalu berhenti.

### v0.5.4 — Perbaikan login & register Google/Facebook (proyek Firebase + App Facebook baru)
- **Login & register Google**: `webClientId` di `Login` dan `Register` dipindah ke proyek Firebase baru (`baqi-f0c55`), agar cocok dengan `google-services.json` yang dipakai aplikasi.
- **Login & register Facebook**: `facebook_app_id` diganti ke **App Facebook baru** (`39671816512431633`), dan `android/app/google-services.json` diganti ke konfigurasi Firebase baru.
- **Registrasi akun baru**: `uid` kini memakai `result.data.trid` dari server (sebelumnya `JSON.stringify(datas[0].id)`), sehingga akun yang baru mendaftar langsung bisa membaca konten.
- **CI rilis**: keystore rilis di-decode dari GitHub Secret `UPLOAD_KEYSTORE_BASE64` — sebelumnya keystore dibuat baru di setiap build sehingga SHA-1 berubah dan login Google/Facebook gagal.
- **Aset**: tambah 5 gambar banner "Buat Kamu" (`konten_info.jpg`, `konten_pencapaian.jpg`, `konten_pengajian.jpg`, `konten_quote.jpg`, `konten_tips.jpg`).

### v0.5.3 — Perbaikan layar hitam saat membuka detail grup + warna kartu menu Petrofisika/CEOR
- Perbaiki **layar hitam** saat membuka **detail grup yang diikuti** (`GrupDetail`): nilai peringkat (`value.rank`) kini dihitung dengan pengaman `null` — anggota tanpa data peringkat tampil `-` dan tidak lagi memicu `TypeError` yang menghitamkan layar sekaligus mengeluarkan app saat tombol back ditekan.
- Ubah **warna kartu** di halaman pilih materi **Petrofisika / Chemical EOR**: Petrofisika biru (`#1F618D`), Chemical EOR hijau/tosca (`#00AF90`).
- Perbaiki **foto anggota** di halaman **Tambah Anggota** (`TambahMember`): pakai **foto profil anggota** bila ada, jika tidak jatuh ke **avatar bawaan** (`icUsertemp`).
- Paksa **tema terang** (`Theme.AppCompat.Light.NoActionBar`) di `styles.xml` agar tampilan tidak berubah gelap saat perangkat mode gelap.

### v0.5.2 — Halaman Ujian terpusat: pilih materi (Qur'an / Petrofisika / CEOR)
- Menu **Ujian** di Beranda kini menampilkan **pilihan materi**: **Memahami Qur'an**, **Petrofisika**, dan **Chemical EOR**.
- **Memahami Qur'an**: sama seperti sebelumnya — daftar Level 1–5 lalu pilih Grammer Test / Final Test.
- **Petrofisika / Chemical EOR**: daftar bab (Petrofisika Bab 1–7 / CEOR Bab 1–5); tiap bab berupa kartu berisi **nama bab** + label **"Ujian Akhir Bab · TES AKHIR"**, ditekan langsung masuk ujian.
- Tombol "Ujian Akhir Bab · TES AKHIR" **dipindahkan** dari halaman bab (`PetroLevel`) ke halaman Ujian — halaman bab kini fokus belajar. **Isi soal tidak diubah.**

### v0.5.1 — Drag & drop opsi panjang rapi + logo halaman pilihan materi Petrofisika & CEOR
- Drag & drop di `Exam` & `FinalExam`: keping jawaban berteks panjang otomatis **satu kolom** + `minHeight`/padding agar tidak terpotong/bertabrakan.
- Logo BAQI di halaman pilihan materi **Petrofisika & CEOR** (pola sama persis halaman lain, latar tetap putih).

### v0.4.7 — Perbaikan opsi dobel & hardening render soal di semua ujian
- Perbaiki **opsi dobel** di 25 soal kurikulum Quran: entri jawaban ganda dibuang (jawaban benar tidak diubah) — hilang tampilan opsi yang tampak hijau/terkunci sejak awal, termasuk soal **drag** dengan keping dobel. Impor `output/sql_fix_opsi_dobel_v1.sql` (HEX 100% ASCII).
- Betulkan `correct_option` `QST…612` (`تُنۢبِتُ الْاَرْضُ`) dari "Kami tidak akan pernah bertahan" → **"bumi tumbuh"**.
- Hardening `Exam` & `FinalExam`: `key={option}` → `key={index}` + keyExtractor berbasis index — render opsi berteks kembar tidak lagi kacau (highlight & sentuh normal).

### v0.4.6 — Hilangkan artefak drag & drop tersisa + impor yes/no anti-corrupt
- Hilangkan **artefak/ghost drag & drop tersisa** di `Exam` & `FinalExam`: `<DraxProvider>` diberi `key` unik per soal (`drax-id-${index}` / `drax-en-${index}`) sehingga instance Drax di-remount total tiap ganti soal — state clone/bayangan tidak lagi bocor ke soal berikutnya.
- Sertakan SQL impor v3 (`sql_pilot_yesorno_mtr5_v3.sql`) untuk 3 soal Yes/No "Kata Ganti" dengan teks Arab di-encode **HEX** (`CONVERT(0x… USING utf8mb4)`) — file 100% ASCII, charset import apa pun tidak bisa mengubah Arab menjadi `?`.

### v0.4.5 — Perbaikan drag & drop + urutan soal acak + pilot yesorno Quran
- Perbaiki sisa **bayangan hijau pada drag & drop** (Quran): `hoverDragReleasedStyle` kini `opacity: 0` — clone kotak jawaban langsung hilang saat dilepas, tidak ada lagi lengkungan hijau yang nyangkut di posisi drop.
- **Urutan soal diacak** setiap ujian dimuat (`Exam` & `FinalExam`) sehingga tipe soal tercampur acak, tidak beruntun.
- Tambah 3 soal tipe **Yes/No** materi "Kata Ganti" (Level 1 · Sublevel 1) di kurikulum Quran (total jadi 10 soal) dengan import `SET NAMES utf8mb4` agar huruf Arab tidak rusak.

### v0.4.4 — Perbaikan border & drag-and-drop di semua ujian
- Perbaiki tampilan border pada pilihan jawaban **Ujian Akhir Bab / Final Test** (file `FinalExam`): `borderRadius` = setengah tinggi elemen + `overflow: hidden` — garis border tidak lagi "nyembul" di pojok kanan.
- Perbaiki bug **drag & drop** di `Exam` dan `FinalExam`: clone kotak jawaban setelah di-drop benar-benar hilang (`opacity: 0`) — tidak ada sisa kotak transparan yang nyangkut di layar.

### v0.4.3 — Ikon baru & perbaikan border pilihan jawaban
- Ganti ikon menu "Petrofisika & CEOR" di halaman Beranda dengan versi baru yang lebih proporsional.
- Perbaiki tampilan border pada pilihan jawaban soal (`borderRadius` = setengah tinggi elemen + `overflow: hidden`) sehingga garis border melengkung sempurna di semua sudut — berlaku untuk semua tipe soal (pilihan ganda, multi, gambar, drag).

### v0.4.2 — Penyesuaian nama file APK
- Nama file APK hasil build rilis diganti menjadi `baqi-vX.Y.Z.apk` (release bertag) dan `baqi-dev.apk` (build otomatis dari branch main).

### v0.4.1 — Menu baru & perbaikan tampilan
- Ikon menu Petrofisika & CEOR di halaman Beranda diganti dengan ikon khusus.
- Menu Petrofisika & CEOR dipecah menjadi dua sub-menu: **Petrofisika** (7 bab) dan **Chemical EOR** (5 bab), masing-masing dengan ikonnya sendiri.
- Perbaiki daftar bab: konten bisa di-scroll penuh sampai bawah — item terakhir (Petrofisika Bab 7) beserta tombol "Ujian Akhir Bab · TES AKHIR" tidak lagi terpotong.

### v0.4.0 — Rilis APK ber-version
- Perbaiki bug Final Test di menu Petrofisika & CEOR.
- Tombol "Ujian Tata Bahasa" tidak lagi ditampilkan pada materi Petrofisika & CEOR.
- Konten lengkap: 12 bab, 36 sub-bab, 72 materi, 960 soal.

---

## 🤝 Kontribusi

Terbuka untuk kontribusi! Silakan buat *issue* untuk melaporkan bug atau *pull request* untuk perbaikan/fitur baru. Pastikan perubahan tetap konsisten dengan struktur dan gaya kode yang ada.

## 📄 Lisensi

Hak cipta © BAQI — GMJ Global Energy. Seluruh materi pembelajaran (materi, soal, kurikulum) adalah konten eksklusif aplikasi BAQI.
