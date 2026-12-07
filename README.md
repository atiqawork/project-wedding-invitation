# Meli & Sandi — Wedding Invitation

Website undangan digital React + Vite dengan konsep Contemporary Malay Editorial.

## Menjalankan project

1. Ekstrak ZIP ini.
2. Buka folder `meli-sandi-invitation` di VS Code.
3. Buka Terminal di VS Code.
4. Jalankan:

```bash
npm install
npm run dev
```

5. Buka alamat lokal yang muncul di terminal, biasanya `http://localhost:5173`.

## Mengubah nama tamu

Tambahkan parameter `to` pada URL:

```text
http://localhost:5173/?to=Keluarga%20Bapak%20Andi
```

Nama tamu pada cover akan mengikuti nilai tersebut.

## Menambahkan musik

Letakkan file MP3 yang kamu punya di:

```text
public/music/wedding-song.mp3
```

Musik akan dicoba diputar setelah tombol BUKA UNDANGAN diklik. Browser dapat membatasi autoplay, jadi tombol SOUND ON/OFF tetap tersedia.

## Bagian yang perlu diperiksa sebelum dipublikasikan

- Pastikan kembali ejaan nama keluarga dan daftar turut mengundang.
- Periksa tanggal, jam, dan alamat acara.
- Pastikan tautan Google Maps benar.
- Ganti atau tambahkan musik yang memang boleh digunakan.
- Periksa tampilan di HP dan desktop.

## Catatan

- Countdown menggunakan tanggal 20 Desember 2026 pukul 10.00 WIB.
- Tombol Add to Calendar mengunduh file `.ics`.
- Website tidak menggunakan backend, RSVP, atau galeri foto.
- Font diambil dari Google Fonts sehingga koneksi internet diperlukan untuk memuat font tersebut.
