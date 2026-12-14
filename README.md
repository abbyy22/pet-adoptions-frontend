# PawHome Frontend

Frontend React + Vite. Project ini memakai REST API dari `pet-adoptions-backend`; keduanya tetap berjalan dan dikelola terpisah.

## Menjalankan

```bash
npm install
npm run dev
```

Default API: `http://localhost:3000`. Jika backend memakai URL lain, buat `.env` lokal berdasarkan `.env.example` dan isi `VITE_API_URL`. Jalankan migrasi PostgreSQL backend sebelum mengirim pengajuan adopsi.

## Halaman

- `/#home`: ringkasan database dan hewan pilihan.
- `/#pets`: katalog publik dengan pencarian, filter, pengurutan, pagination, dan detail.
- `/#pet/:id`: profil hewan dari API.
- `/#guide`: panduan dan checklist persiapan.
- `/#contact`: formulir pengajuan adopsi yang dikirim ke backend.
- `/#admin`: tambah, lihat, ubah, dan hapus data hewan.
- `/#login`: daftar atau masuk untuk memperoleh token sebelum mengelola data.

Validasi formulir pengelolaan hewan mengikuti DTO backend. Data publik, termasuk pilihan hewan di formulir adopsi, dimuat dari API; gambar katalog memakai URL yang sudah tersedia di desain. Login menyimpan access token dan request `/auth/me` memverifikasi sesi sebelum halaman pengelolaan dimuat.

## Pemeriksaan

```bash
npm run lint
npm run build
```
