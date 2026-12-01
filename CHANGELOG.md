# Changelog BAQI

## v1.0.0 — Sinkronisasi Native dan PWA

- Hotfix: menghapus pembuatan animasi native di dalam render kartu riwayat yang dapat menyebabkan force close pada halaman Kemajuan setelah migrasi data.
- Progress bar riwayat kini dirender secara statis dengan batas 0–100%, disertai pengaman nilai null dan cleanup listener navigasi yang kompatibel.
- Aplikasi Native memakai API PWA sebagai sumber pusat untuk identitas, profil/avatar, kemajuan, ranking, hasil ujian, grup, dan resume ujian.
- Autentikasi Native memakai Bearer access token dan rotating refresh token; sesi persisten Android disimpan dengan EncryptedSharedPreferences dan Android Keystore, tanpa fallback plaintext.
- Hasil ujian Native dikirim secara idempotent ke endpoint pusat dan resume ujian diisolasi per akun serta kuis.
- Halaman Kemajuan hanya memanggil endpoint progress satu kali, menampilkan cache lebih cepat, lalu memperbarui data di background.
- Halaman Kemajuan kembali mengambil data saat layar mendapat fokus dan memakai bahasa aktif; hasil ujian yang baru diselesaikan langsung muncul tanpa restart aplikasi.
- Persentase Kemajuan dirender langsung beserta jumlah ujian selesai/total.
- Riwayat skor, ranking grup, dan resume legacy yang valid dimigrasikan ke pusat secara idempotent; orphan dan state invalid dipertahankan dalam laporan karantina.
- Urutan konten banner dibalik tanpa mengubah desain, dan warna kategori CEOR di Ranking disamakan menjadi cyan.
- Judul **Uji Sumur dan Pengasaman** diperbarui menjadi **Stimulasi Sumur dan Pengasaman**; judul kartu materi dan ujian dipertahankan satu baris dengan ukuran teks adaptif.
- Versi Android, `package.json`, dan `package-lock.json` diselaraskan menjadi **1.0.0**.

## v0.9.1 — Konsistensi Warna & Multi-Tambah Anggota

- Warna kartu bab, sublevel, dan ujian Uji Sumur dan Pengasaman mengikuti pola hijau, oranye, kuning-hijau, dan biru gelap seperti kurikulum lain.
- Hasil pencarian Tambah Anggota dapat dipilih lebih dari satu; kartu terpilih memakai border hijau, latar hijau lembut, dan indikator pilihan di kanan.
- Tombol **Tambah Terpilih** menambahkan seluruh user yang ditandai dalam satu transaksi backend.
- Tombol **Tambah Terpilih** diposisikan tetap di bagian bawah layar agar selalu terlihat setelah user dipilih.
- Judul header halaman Quran mengikuti bahasa aplikasi: **Memahami Al-Qur'an** (ID) dan **Understand Qur'an** (EN).
- Fitur hapus beberapa anggota yang sudah tersedia tetap dipertahankan.

## v0.9.0 — Uji Sumur dan Pengasaman

- Menu Ilmu Perminyakan menambahkan kategori **Uji Sumur dan Pengasaman** dengan ikon khusus.
- Kurikulum baru terdiri atas 4 bab, 17 sublevel, dan 37 materi yang dipetakan dari buku *Pengasaman Sumur Minyak*.
- Setiap menu baca memakai potongan PDF sesuai batas topiknya; versi Indonesia dan English memakai dokumen sumber yang sama.
- Paket ujian menyediakan 555 soal bilingual berbasis halaman dan kutipan sumber: 185 soal materi, 170 Ujian Pelajaran, 40 Inisialisasi, 80 Final Test, dan 80 Final Advanced.
- Menu Ujian dan Ranking mendukung kategori baru; seluruh daftar kategori yang bertambah dapat digulir pada layar kecil.

## v0.8.2 — Pilihan Bahasa Video

- Halaman **Watch** kini memiliki pemilih bahasa video: **Indonesia** / **English**.
- Video Indonesia dibaca dari `watch_id`, video English tetap dari `watch` / `params.link`.
- Pilihan tersimpan di `AsyncStorage` dengan kunci `video-language`; jika belum ada, mengikuti bahasa aplikasi dan jatuh ke versi yang tersedia.
- Helper `getYoutubeId` menerima `youtu.be`, `watch?v=`, `embed/`, dan `shorts/`, termasuk tautan dengan `?si=...`.
- Opsi tanpa video dinonaktifkan dan diberi label **Segera hadir** / **Coming soon**.
- Jika kedua video kosong, pemilih disembunyikan dan halaman menampilkan pesan **Video belum tersedia**.
- Batch awal Qur'an memetakan 25 video Indonesia: 6 materi Level 1 dan 19 materi Level 2; materi lainnya tetap berstatus **Segera hadir**.
- Jarak antara player, pemilih bahasa video, dan teks deskripsi dirapatkan agar halaman Watch lebih nyaman dibaca.

## v0.8.1 — Konsistensi Tata Letak

- Jarak kartu menu terhadap sisi kiri dan kanan layar diseragamkan pada layar utama, materi, ujian, ranking, dan grup.
- Kartu bab Ilmu Perminyakan memakai area teks fleksibel agar judul panjang tetap rapi.
- Header otomatis memakai tata letak multiline untuk judul panjang dan tidak lagi melewati sisi kanan layar.
- Tombol **Tonton** disembunyikan pada materi yang tidak memiliki URL video, termasuk materi Migas Non-Konvensional.
- Lebar kartu pada Beranda dikembalikan ke ukuran ringkas dan tetap terpusat.
- Menu Ujian dan Ranking menambahkan kategori Migas Non-Konvensional untuk paket soal MNK.
- Paket MNK mengaktifkan 880 soal bilingual: 240 soal materi, 240 Ujian Pelajaran, 80 Inisialisasi, 160 Final Test, dan 160 Final Advanced.
- Posisi jawaban `option` tersebar merata pada A/B/C/D; opsi `multi` dan `drag` diacak tanpa mengubah kunci jawaban.
- Tombol **Tonton** tetap ditampilkan pada materi tanpa video dengan tampilan redup dan pesan bahwa video belum tersedia.
- Mode English menampilkan judul English untuk bab, sublevel, materi, serta header ujian Ilmu Perminyakan.

## v0.8.0 — Migas Non-Konvensional

- Menu Ilmu Perminyakan menambahkan kategori **Migas Non-Konvensional** dengan ikon khusus.
- Materi terdiri atas 8 bab, 24 sublevel, dan 48 menu baca dari dua buku sumber.
- Judul materi tersedia dalam bahasa Indonesia dan English; PDF sumber tetap menggunakan bahasa Indonesia.
- Tombol ujian materi dan ujian pelajaran disembunyikan selama paket soal belum tersedia.
- Petrofisika dan Chemical EOR tetap memakai alur serta data sebelumnya.

## v0.7.0 — Pengelolaan Grup

- Anggota biasa kini memiliki tombol keluar pada baris akunnya sendiri.
- Admin yang ingin keluar dari grup beranggota wajib memilih satu anggota aktif sebagai admin pengganti; jika admin merupakan satu-satunya anggota, grup akan dihapus setelah konfirmasi.
- Menu grup khusus admin kini menyediakan **Tambah Anggota**, **Ganti Nama Grup**, **Ganti Password Grup**, dan **Hapus Anggota**.
- Halaman **Hapus Anggota** mendukung pemilihan beberapa anggota dengan penanda merah dan satu konfirmasi sebelum penghapusan.
- Tampilan pemilihan admin pengganti dibedakan dari penghapusan anggota: nama tidak dicoret dan indikator pilihan memakai warna hijau.
- Menu hamburger diperbaiki agar seluruh opsi, termasuk **Hapus Anggota**, tidak tertutup elemen halaman grup.
- Panel menu admin kini menyesuaikan lebar isi dan menjaga konten tetap rapi di dalam sudut panel.
- Ranking grup hanya menghitung pengguna aktif yang masih menjadi anggota grup. Riwayat skor tidak dihapus, tetapi mantan anggota tidak lagi memengaruhi posisi anggota aktif.
- Poin ranking grup berasal dari skor ujian yang diperoleh ketika pengguna sedang menjadi anggota grup.
- Label menu Beranda diperbarui menjadi **Memahami Al-Quran** dan **Memahami Ilmu Perminyakan**, termasuk padanan English.
- Tombol lanjut pada Ujian dan Final Exam kini tetap berada dekat dasar layar ketika konten pendek, tanpa menghilangkan scroll untuk konten panjang.
- Penanda target drag pada Ujian dan Final Exam memakai border kuning 3dp dengan latar kuning transparan.
- Gambar dekorasi di bagian bawah halaman Ujian dan Final Exam dihapus agar area soal lebih bersih.
- Metadata versi npm pada `package.json` dan `package-lock.json` diselaraskan menjadi **0.7.0** sesuai versi APK Android.
- Backend grup menambahkan validasi admin untuk perubahan nama/password, penambahan dan penghapusan anggota, serta transfer admin. Tidak ada perubahan struktur database.

## v0.6.6 — Perbaikan Anggota Grup

- Jumlah anggota grup kini hanya menghitung akun pengguna yang masih aktif.
- Label **Admin** ditampilkan sebagai badge di samping nama pembuat grup dan terlihat oleh semua anggota.
- Area target soal drag pada Ujian dan Final Exam diperjelas dengan garis kuning dan latar kuning transparan.
- Tidak ada perubahan pada fitur selain tampilan dan perhitungan anggota grup.

## v0.6.5 — Ranking Gabungan

- **Home** kini hanya memiliki satu menu **Ranking**.
- Ranking keseluruhan dan ranking materi digabung dalam satu halaman dengan tab **Semua**, **Qur'an**, **Petrofisika**, dan **CEOR**.
- Data setiap tab disimpan sementara di memori agar tidak dimuat ulang saat pengguna bolak-balik tab.
- Menambahkan loading state, empty state, error state, serta tombol **Coba Lagi**.
- Label **Total Skor** hanya dipakai pada tab Semua; tab materi memakai label **Skor**.
- Foto profil memakai center crop berbentuk lingkaran secara konsisten.
- Halaman dan route Ranking Materi lama dihapus. Backend dan database tidak berubah.
- Ukuran tombol **Ganti Bahasa / Change Language** di header Beranda diseragamkan agar teks English tidak membuat tombol membesar.

## v0.6.4 — Hotfix Ranking Umum

- Memperbaiki force-close pada **Ranking Umum** ketika daftar memuat pengguna tanpa foto profil.
- Avatar kosong sekarang memakai aset profil bawaan dengan format `Image source` React Native yang benar.
- Tidak ada perubahan pada backend, database, Ranking Materi, atau fitur lainnya.

## v0.6.3 — Ranking Umum & Ranking Materi

- **Ranking Umum** — menu ranking yang lama tetap ada, kini berjudul "Ranking Umum" dan menampilkan nomor peringkat pada daftar.
- **Ranking Materi (baru)** — kartu baru di Beranda dengan 3 tab kategori: **Qur'an**, **Petrofisika**, dan **CEOR**. Masing-masing menampilkan skor & peringkat pengguna di kategori tersebut, lalu daftar Top 10 peserta.
- **Pembeda 3 besar** — peringkat 1, 2, dan 3 memakai warna emas, silver, dan perunggu.
- **Empty state** — kategori tanpa peserta menampilkan pesan "Belum ada peserta di kategori ini".
- **Backend** — endpoint skor menerima parameter `kategori` (`quran` / `petro` / `ceor`) tanpa perubahan struktur database.
- Ranking tetap menghitung seluruh aktivitas (kuis materi + ujian pelajaran/grammer + final test) sesuai kategorinya.

## v0.6.2 — Perbaikan Branding & Terjemahan

- **Branding aplikasi** — ganti sebutan "Bahasa Qur'an" → "Ilmu" & "Bahasa Qur'an Interaktif" → "Memahami Ilmu Secara Interaktif" di seluruh UI (Splash Screen, Beranda, Menu) — file `App/Translate/id/common.js` & `App/Translate/en/common.js`.
- **Splash Screen deskripsi** (`baqi_desk`) kini "Memahami Ilmu Secara Interaktif" (ID) / "Understanding Knowledge Interactively" (EN).
- Judul aplikasi (`judulApp`) diubah ke "Mari Belajar Ilmu Dengan BaQi" (ID) / "Let's Learn Knowledge With BaQi" (EN).
- Menu utama "Memahami Qur'an" → "Memahami Ilmu" (ID) / "Understand Knowledge" (EN).
- Non-fungsional: tidak ada perubahan logika ujian, soal, atau data server.

## v0.6.1 — Perbaikan Ujian 3 Sesi (Petrofisika & CEOR)

- **Sesi 3 "Final Test Advanced" kosong / tidak bisa dibuka** — diperbaiki. Penyebabnya karakter non-ASCII (×, ³, µ, φ, σ, θ, °) pada soal baru; kolom DB `latin1` membuat `json_encode` gagal sehingga API membalas **body kosong**. Semua teks soal Inisialisasi & Final Advanced kini ASCII (`×` → `x`, `³` → `3`, `µm` → `um`, `φ` → `phi`, dst.).
- **Opsi jawaban `false` / kosong** — diperbaiki. Panjang `serialize()` tidak cocok saat karakter multi-byte disimpan di kolom `latin1`, sehingga `unserialize()` gagal. Setelah teks ASCII, opsi tampil normal.
- **Jawaban benar tidak lagi selalu di opsi A** — opsi tipe `option`/`multi` diacak di data (distribusi A/B/C/D = 55/74/47/52 dari 228 soal option), teks jawaban benar tetap sama.
- **Soal tipe `drag`** — jumlah pilihan jawaban kini **jumlah slot + 1** (ditambah 1 pengecoh) agar tidak semua pilihan menjadi jawaban.
- **Soal lama Final Test Bab 2** (`FQT...0389`, tipe multi) yang `options`/`correct_option` = `false` ikut diperbaiki.
- **Judul header ujian panjang** kini turun ke baris baru (khusus layar ujian; layar lain tidak berubah).
- **Pengaman data opsi rusak/kosong** di layar ujian supaya tidak macet atau force close.
- Non-Petro/CEOR **tidak berubah**.

## v0.6.0 — Ujian 3 Sesi (Petrofisika & CEOR)

- **Mekanisme ujian 3 sesi per bab** (khusus Petrofisika & CEOR):
  1. **Sesi 1 — Soal Inisialisasi** (10 soal: option 7, multi 1, drag 1, yesorno 1) — ambang lulus **8/10**
  2. **Sesi 2 — Final Test** (20 soal lama, tidak diubah) — ambang lulus **18/20**
  3. **Sesi 3 — Final Test Advanced** (20 soal baru: option 12, multi 4, drag 2, yesorno 2) — ambang lulus **18/20**
- **Alur lulus/gagal**: lulus → skor disimpan (`skors`, `excerpt` = sesi) → otomatis lanjut sesi berikutnya; gagal → modal **"Perbaiki soal yang salah, sebelum lanjut"** → ulang hanya soal yang salah sampai memenuhi ambang.
- **360 soal baru** (12 bab × 30 soal: 10 Inisialisasi + 20 Advanced) ditambahkan ke tabel `final_exam` (ID `FQT...0600`–`...0959`). Soal lama 20/bab dipakai apa adanya sebagai Sesi 2.
- **DB**: kolom `excerpt` varchar(15) → nama sesi pendek `Inisialisasi` / `Final Advanced`, label tampil penuh via app.
- **Non-Petro/CEOR** (Level 1–5, Grammer Test, Ujian Pelajaran) **tidak berubah** — alur baru hanya aktif dengan parameter `flow: 'petro3'`.

## v0.5.5 — Perbaikan hapus akun, tombol Masuk di Register & spinner Lupa Kata Sandi

- **Hapus akun**: setelah akun berhasil dihapus, data login di perangkat kini ikut dibersihkan (`AsyncStorage.clear()`) sebelum aplikasi kembali ke halaman **Login**. Sebelumnya data lama tetap tersimpan, sehingga saat aplikasi dibuka ulang layar **Splash** langsung masuk ke Beranda dengan akun yang sudah tidak ada (semua menu jadi error).
- **Tombol "Masuk" di halaman Register**: kini membuka halaman **Login**. Sebelumnya hanya memunculkan notifikasi "berhasil" palsu.
- **Lupa Kata Sandi**: loader tidak lagi berhenti tanpa kabar saat server membalas status di luar 200/404/500 — kini muncul pesan kesalahan umum (`err_data`) dan loader selalu berhenti.

## v0.5.4 — Perbaikan login & register Google/Facebook (proyek Firebase + App Facebook baru)

- **Perbaiki login & register Google**: `webClientId` di `App/Containers/Login` dan `App/Containers/Register` diganti ke proyek Firebase baru (`baqi-f0c55`). Sebelumnya masih menunjuk proyek Google lama, sehingga konfigurasi login Google tidak cocok dengan `google-services.json` yang dipakai aplikasi.
- **Perbaiki login & register Facebook**: `facebook_app_id` di `android/app/src/main/res/values/strings.xml` diganti ke **App Facebook baru** (`39671816512431633`), dan `android/app/google-services.json` diganti ke konfigurasi Firebase baru.
- **Perbaiki `uid` hasil registrasi**: kini memakai `result.data.trid` (ID user dari server). Sebelumnya memakai `JSON.stringify(datas[0].id)` sehingga `uid` yang disimpan tidak sesuai — akibatnya akun yang baru mendaftar tidak bisa membaca konten.
- **CI rilis**: keystore rilis kini di-decode dari GitHub Secret `UPLOAD_KEYSTORE_BASE64` (sebelumnya keystore dibuat baru di setiap build, sehingga SHA-1 aplikasi berubah-ubah dan login Google/Facebook gagal).
- **Aset**: tambah 5 gambar banner "Buat Kamu" (`konten_info.jpg`, `konten_pencapaian.jpg`, `konten_pengajian.jpg`, `konten_quote.jpg`, `konten_tips.jpg`).

## v0.5.3 — Perbaikan layar hitam saat membuka detail grup + warna kartu menu Petrofisika/CEOR

- Perbaiki **layar hitam** saat membuka **detail grup yang diikuti** (`App/Containers/Group/GrupDetail`): nilai peringkat (`result.data.value.rank`) sebelumnya dievaluasi **di dalam** fungsi updater `setState`, padahal untuk anggota yang belum punya data peringkat server membalas `status 200` dengan `value` **`null`** — memicu `TypeError` di fase render yang menggulingkan seluruh tampilan (layar hitam + tombol back keluar app). Kini nilai dihitung **lebih dulu** dengan pengaman `null`; bila kosong ditampilkan `-` (kolom peringkat), sama seperti fallback status 404/500.
- Ubah **warna kartu** di halaman pilih materi **Petrofisika / Chemical EOR** (`App/Containers/Petrofisika`): kartu **Petrofisika** kini biru (`#1F618D`), kartu **Chemical EOR** kini hijau/tosca (`#00AF90`).
- Perbaiki **foto anggota** di halaman **Tambah Anggota** (`App/Containers/Group/TambahMember`): avatar kini memakai **foto profil anggota** (`item.value.picture`) bila tersedia, dan otomatis jatuh ke **avatar bawaan** (`icUsertemp`) bila anggota belum punya foto (sebelumnya selalu menampilkan gambar bawaan).
- Paksa **tema terang** (`Theme.AppCompat.Light.NoActionBar`) di `android/app/src/main/res/values/styles.xml` (sebelumnya `DayNight`) agar tampilan tidak otomatis berubah gelap saat perangkat memakai mode gelap.

## v0.5.2 — Halaman Ujian terpusat: pilih materi (Qur'an / Petrofisika / CEOR)

- Halaman **Ujian** (menu "Ayo Uji Kemampuanmu" di Beranda) kini menampilkan **pilihan materi**: **Memahami Qur'an**, **Petrofisika**, dan **Chemical EOR** (`App/Containers/ExamMenu`).
- **Memahami Qur'an** → tetap sama seperti sebelumnya: daftar **Level 1–5**, lalu pilih **Grammer Test / Final Test** (halaman `HomeExam` tidak diubah, hanya disambung dari menu materi baru).
- **Petrofisika** & **Chemical EOR** → daftar bab (**Petrofisika Bab 1–7** / **CEOR Bab 1–5**); setiap bab berupa kartu berisi **nama bab** (keterangan) + label **"Ujian Akhir Bab · TES AKHIR"**, ditekan langsung masuk ujian (`App/Containers/ExamPetro`).
- Tombol **"Ujian Akhir Bab · TES AKHIR"** **dipindahkan** dari halaman bab (`PetroLevel`) ke halaman Ujian — halaman bab kini fokus untuk belajar. **Isi soal tidak diubah.**

## v0.5.1 — Drag & drop opsi panjang rapi + logo halaman pilihan materi Petrofisika & CEOR

- Perbaiki tata letak **drag & drop** di `Exam` & `FinalExam`: keping jawaban berteks panjang (mis. terjemahan ayat) kini otomatis disusun **satu kolom** (`numColumns` 1 bila ada opsi > 15 karakter), keping jawaban (`draggable`) dan kotak jawaban (`receiver`) memakai **`minHeight` + padding vertikal** sehingga teks panjang tidak terpotong/bertabrakan, dan area drag disusun vertikal (`width: 100%`, `alignItems: center`).
- Tambahkan **logo BAQI** di halaman pilihan materi **Petrofisika & CEOR** (`App/Containers/Petrofisika`): pola posisi & ukuran sama persis dengan halaman lain (`viewCenterAbsolute`, logo `256×270` `resizeMode: contain`), latar tetap putih.

## v0.5.0 — Konten lengkap Level 6 Qur'an (Al-Baqarah 142–176)

- **Isi kurikulum Level 6** (Memahami Qur'an) secara penuh: 5 sublevel baru (37–41), 40 materi, dan **280 soal** — tafsir & tata bahasa **Al-Baqarah ayat 142–176**, mengikuti pola understandquran.com Course 6.
- Susunan ujian per materi konsisten dengan Level 1–5: materi **Qur'an** 6 soal (5 pilihan ganda + 1 yes/no), materi **Tata Bahasa** 8 soal (7 pilihan ganda + 1 yes/no, sebagian dengan tipe jawaban banyak/`multi`).
- Impor konten via `quran-yesorno/l6/output/l6/*.sql` (`00_sublevels.sql` + `01–05_sublevelN.sql`): teks Arab di-encode **HEX** (`CONVERT(0x… USING utf8mb4)`), file 100% ASCII — aman terhadap charset koneksi import apa pun.
- Level 6 kini utuh di server: **5 sublevel · 40 materi · 280 soal**; diverifikasi `Masalah: 0` melalui pengecekan API read-only.

## v0.4.7 — Perbaikan opsi dobel & hardening render soal di semua ujian

- Perbaiki **opsi jawaban yang teksnya dobel** di 25 soal kurikulum Quran (Level 1–5): entri ganda dibuang sehingga tersisa opsi unik (jawaban benar tidak diubah) — menghilangkan tampilan jawaban dobel yang salah satu opsi atasnya tampak hijau/terkunci sejak awal, termasuk soal **drag** dengan keping dobel. Impor via `output/sql_fix_opsi_dobel_v1.sql` (teks Arab di-encode **HEX** `CONVERT(0x… USING utf8mb4)`, file 100% ASCII).
- Bonus: betulkan `correct_option` soal `QST…612` (`تُنۢبِتُ الْاَرْضُ`) dari "Kami tidak akan pernah bertahan" → **"bumi tumbuh"** (sesuai `correct_en` "the earth grows"; nilai persis ada di opsi).
- **Hardening render soal** di `Exam` & `FinalExam`: `key={option}` diganti `key={index}` dan `keyExtractor` list multi-select memakai index — bila ke depan ada opsi berteks sama, state highlight & handler sentuh tidak lagi kacau (tidak ada opsi yang tampak sudah-terjawab/seleksi ganda).

## v0.4.6 — Hilangkan artefak drag & drop tersisa + impor yes/no anti-corrupt

- Hilangkan **artefak/ghost drag & drop yang masih tersisa** di `Exam` & `FinalExam`: seluruh `<DraxProvider>` kini diberi `key` unik per soal (`drax-id-${index}` / `drax-en-${index}`) sehingga instance Drax di-**remount total** setiap kali ganti soal — state clone/bayangan yang bocor ke soal berikutnya (termasuk ke tipe soal lain) hilang sepenuhnya.
- Sertakan file impor SQL versi 3 (`sql_pilot_yesorno_mtr5_v3.sql`) untuk 3 soal Yes/No materi "Kata Ganti": teks Arab di-encode **HEX** (`CONVERT(0x… USING utf8mb4)`) sehingga file 100% ASCII — pengaturan charset koneksi import apa pun (latin1/cp1252) tidak bisa lagi mengubah huruf Arab menjadi `?`.

## v0.4.5 — Perbaikan drag & drop + urutan soal acak + pilot yesorno

- Perbaiki sisa **bayangan hijau pada drag & drop** (Quran) di `Exam` & `FinalExam`: selain `dragReleasedStyle`, kini `hoverDragReleasedStyle` juga dibuat `opacity: 0` sehingga clone kotak jawaban yang ikut jari langsung hilang saat dilepas (tidak ada lagi lengkungan/sisa kotak yang nyangkut di posisi drop).
- **Urutan soal diacak** setiap kali ujian dimuat di `Exam` & `FinalExam` (Fisher–Yates shuffle), sehingga tipe soal (pilihan ganda, multi, yes/no, drag) tercampur acak dan tidak beruntun menurut urutan database.
- Tambahkan 3 soal tipe **Yes/No** pada materi "Kata Ganti" (Level 1 · Sublevel 1) di kurikulum Quran (7 soal lama + 3 baru = 10 soal), plus penghapusan 10 baris pilot yes/no lama yang teks Arabnya rusak saat import. Import dilakukan dengan `SET NAMES utf8mb4` agar huruf Arab tersimpan benar.

## v0.4.4 — Perbaikan border & drag-and-drop di semua ujian

- Perbaiki tampilan border pada pilihan jawaban **Ujian Akhir Bab / Final Test** (`FinalExam`): `borderRadius` disamakan dengan setengah tinggi elemen + `overflow: hidden` sehingga garis border melengkung sempurna di semua sudut (sebelumnya hanya `Exam` yang diperbaiki).
- Perbaiki bug **drag & drop** di `Exam` dan `FinalExam`: clone kotak jawaban setelah di-drop kini benar-benar hilang (`opacity: 0`) melalui style `dragReleased` terpisah — tidak ada lagi sisa kotak transparan/lengkungan yang nyangkut di layar.

## v0.4.3 — Ikon baru & perbaikan border pilihan jawaban

- Ganti ikon menu "Petrofisika & CEOR" di halaman Beranda dengan versi baru yang lebih proporsional.
- Perbaiki tampilan border pada pilihan jawaban soal (klik jawaban): `borderRadius` disamakan dengan setengah tinggi elemen + `overflow: hidden` sehingga garis border melengkung sempurna di semua sudut (tidak ada lagi garis yang "keluar" di pojok kanan), berlaku untuk semua tipe soal (pilihan ganda, multi, gambar, drag).

## v0.4.2 — Penyesuaian nama file APK

- Nama file APK hasil build rilis diganti menjadi `baqi-vX.Y.Z.apk` (release bertag) dan `baqi-dev.apk` (build otomatis dari branch main).

## v0.4.1 — Menu baru & perbaikan tampilan

- Ikon menu Petrofisika & CEOR di halaman Beranda diganti dengan ikon khusus (`icon-petrofisika-chemical-eor.png`).
- Menu Petrofisika & CEOR dipecah menjadi dua sub-menu: **Petrofisika** (7 bab) dan **Chemical EOR** (5 bab), masing-masing dengan ikonnya sendiri (`icon-petrofisika.png` & `icon-chemical-eor.png`).
- Perbaiki daftar bab di halaman bab (Petrofisika/Chemical EOR): konten kini bisa di-scroll penuh sampai bawah — item terakhir (Petrofisika Bab 7) beserta tombol "Ujian Akhir Bab · TES AKHIR" tidak lagi terpotong.

## v0.4.0 — Rilis APK ber-version

- Perbaiki bug Final Test di menu Petrofisika & CEOR (excerpt literal `'Final Test'` sehingga ujian final bab bisa dimuat dari server).
- Di halaman Materi Petrofisika & CEOR: tombol "Ujian Tata Bahasa" tidak lagi ditampilkan (menu ini hanya milik kurikulum Quran), tombol "Ujian Pelajaran" tampil di tengah footer.
- Konten materi & soal Petrofisika + Chemical EOR lengkap: 12 bab, 36 sub-bab, 72 materi, 960 soal (soal materi, ujian pelajaran, dan final test).
