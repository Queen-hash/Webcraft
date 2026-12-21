oke catat di otak mu bagian ini 
"Sudah saya bangun. Semua tetap di dalam D:\yt-automator.
Yang dibuat
- output\ep1-v3\src\film.base.html — engine murni, tanpa satu pun adegan episode 1, tanpa kata/chapter/cut/marquee v3, dan tanpa eksperimen pass2 (#scan, grain drift, camera float, order-book pulse tidak ada).
- output\ep1-v3\BRAND_LOCK.md — kontrak: font + ritme dikunci, warna bebas lewat theme.js, aturan “jangan copy-paste v3”.
- output\ep1-v3\tools\new-episode.ps1 — scaffold episode baru. Dia menyalin film.base.html, bukan film.html episode 1.
- output\ep1-v3\tools\check-brand.mjs — guardrail yang menolak kalau adegan/warna/pass2 nyelip ke base.
- Plan: docs\superpowers\plans\2026-11-30-brand-lock-scaffold.md.
Cara episode berikutnya
Cukup empat file, tidak menyentuh engine:
src/config.js   -> durasi, cuts, chapters, marquee, impact
src/theme.js    -> warna sesuai materi
src/words.js    -> forced alignment VO episode itu
src/scenes.js   -> window.FILM_SCENES(act, helpers) berisi adegan baru
Buat folder:
powershell -ExecutionPolicy Bypass -File tools\new-episode.ps1 -Name episode2 -Vo "D:\yt-automator\output\Audio-2.wav"
Lalu isi scenes.js, jalankan tools\render.ps1.
Verifikasi
- check-brand.mjs src\film.base.html → PASS.
- check-brand.mjs src\film.html (episode 1) → FAIL, dengan benar mendeteksi marquee v3, chapter v3, act(0,7.06, dan marker pass2. Artinya checker benar-benar memisahkan base dari hasil episode 1.
- Smoke test: episode buangan di-scaffold, diberi satu adegan dummy, dirender 2 frame → berhasil (frame tidak kosong), checker PASS, lalu folder buangan saya hapus.
- Final tidak berubah: episode1-trading-bukan-judi-v3.mp4 masih SHA-256 38A5B499…E334BB, identik dengan pass1.mp4. Pass2 juga masih utuh sebagai eksperimen.
Jadi episode berikutnya tidak akan menjadi copypastean v3 — hanya ritme dan fontnya yang diwariskan."
dan bagian ini 
"Aturan Utama Produksi Konten
- Format Naskah: Wajib berupa file plain text .txt biasa. Tanpa format Markdown, simbol khusus, huruf tebal (bold), miring (italic), atau emoji, sehingga siap langsung dimasukkan ke dalam generator TTS Google AI Studio tanpa perlu dibersihkan terlebih dahulu.
- Format Konten & Frekuensi:
- YouTube (Kamar Trader): Video panjang (long-form) berdurasi 8–12 menit (Bahasa Indonesia) sebanyak 2 kali seminggu, ditambah YouTube Shorts yang diambil dari potongan video panjang tersebut.
- Instagram (_nrrdyy): Personal branding sebanyak 1 Reel per minggu. Komposisi konten terdiri dari 70% mindset/motivasi (dalam Bahasa Inggris) dan 30% edukasi trading Bahasa Indonesia yang diambil dari crosspost Shorts YouTube.
- Teknis & Branding:
- Faceless: Produksi video tanpa wajah.
- Voiceover (VO): Menggunakan Google AI Studio (di-generate secara eksternal oleh Anda).
- Pemisahan Akun: YouTube dan Instagram adalah dua brand terpisah; dilarang keras menggabungkan akun dan dilarang menyertakan watermark platform (seperti logo YouTube) pada konten Reels Instagram.
- Crossposting yang Bersih: Reels hasil crossposting wajib berformat vertikal bersih 1080×1920 dengan cover, caption, dan CTA yang disesuaikan khusus untuk platform Instagram, serta waktu upload yang dibuat terjeda (staggered).
Alur Kerja Mingguan
- Senin: Penentuan dan persetujuan topik.
- Selasa: Penyusunan naskah video (dalam bentuk .txt).
- Rabu–Jumat: Proses rekaman VO, editing visual, dan pengunggahan draf video panjang.
- Sabtu: Publikasi Shorts dan Instagram Reels.