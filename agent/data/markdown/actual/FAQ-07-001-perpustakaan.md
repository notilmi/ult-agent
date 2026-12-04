---
id: FAQ-07-001
category: library
title: Layanan Peminjaman dan Pengembalian Bahan Pustaka (Buku) UPA Perpustakaan
responsible_unit: UPA. Perpustakaan (Petugas Perpustakaan/Pustakawan)
form_url: http://perpustakaan.polsri.ac.id
source_title: SOP Peminjaman Bahan Pustaka (Buku) dan SOP Pengembalian Bahan Pustaka (Buku) UPA. Perpustakaan Polsri
source_ref: SOP-02-Perpus Rev. 2 dan SOP-03-Perpus Rev. 2 (berlaku Oktober 2026)
verified_at: 2026-11-20
status: draft
version: 1
---

## Deskripsi Layanan
Layanan sirkulasi UPA. Perpustakaan Politeknik Negeri Sriwijaya (Polsri) yang meliputi peminjaman dan pengembalian bahan pustaka (buku) bagi pemustaka (mahasiswa, dosen, dan tenaga kependidikan). Peminjaman dicatat melalui sistem otomasi perpustakaan (OPAC) dan/atau secara manual, dengan KTM/KTP pemustaka dijaminkan selama buku dipinjam. Pengembalian mencakup pemeriksaan tanggal jatuh tempo, pembayaran denda jika terlambat, penyerahan kembali KTM/KTP, dan pembaruan status buku di OPAC.

## Persyaratan
1. Kartu Tanda Mahasiswa (KTM) atau identitas lain yang masih berlaku (KTP).
2. Buku yang akan dipinjam dibawa ke meja layanan sirkulasi.
3. Batas peminjaman: mahasiswa maksimal 2 (dua) buku selama 7 (tujuh) hari; dosen dan tenaga kependidikan (tendik) maksimal 3 (tiga) buku selama 30 (tiga puluh) hari. Peminjaman dapat diperpanjang 1 (satu) kali.
4. Buku dikembalikan tepat waktu dan dalam kondisi baik. Keterlambatan, kerusakan, atau kehilangan dikenakan sanksi sesuai ketentuan yang berlaku.

## Prosedur Layanan

### Peminjaman Buku (SOP-02-Perpus)
1. Pemustaka mencari buku secara mandiri di rak atau melalui katalog digital (OPAC).
2. Pemustaka membawa buku ke meja layanan sirkulasi beserta KTM/KTP dan mencatat identitas buku.
3. Petugas memeriksa kondisi fisik buku (tidak rusak dan tidak ada halaman hilang).
4. Petugas memberi stempel batas tanggal pengembalian pada lembar tanggal kembali (date slip).
5. Petugas menyerahkan buku kepada pemustaka, sedangkan KTM/KTP dijaminkan sesuai aturan yang berlaku.
6. Petugas/Pustakawan menginput kartu kendali di katalog elektronik (OPAC).
7. Selesai.

### Pengembalian Buku (SOP-03-Perpus)
1. Pemustaka menyerahkan buku kepada petugas dengan menyebutkan nama peminjam.
2. Petugas mencari kartu peminjaman (kartu kendali) pada kotak kartu.
3. Petugas mencocokkan nomor inventaris pada kartu kendali dengan nomor inventaris pada buku.
4. Petugas memeriksa tanggal jatuh tempo dan ada tidaknya denda keterlambatan.
5. Jika ada denda, pemustaka membayar denda sesuai ketentuan yang berlaku dan pembayaran dicatat dalam buku denda.
6. Petugas/Pustakawan membubuhkan paraf pada kolom tanggal kembali di lembar pengembalian buku.
7. Petugas menyerahkan kembali KTM/KTP kepada pemustaka.
8. Petugas memperbarui status peminjaman buku pada sistem OPAC menjadi dikembalikan.

## Alur Kerja (Mermaid)

### Alur A: Peminjaman Buku
```mermaid
flowchart TD
    A(["Mulai"]) --> B["1. Pemustaka mencari buku di rak atau OPAC<br/>5 menit"]
    B --> C["2. Pemustaka membawa buku dan KTM/KTP ke meja sirkulasi, mencatat identitas buku<br/>1 menit"]
    C --> D["3. Petugas memeriksa kondisi fisik buku<br/>1 menit"]
    D --> E["4. Petugas memberi stempel batas tanggal kembali pada date slip<br/>1 menit"]
    E --> F["5. Petugas menyerahkan buku, KTM/KTP dijaminkan<br/>1 menit"]
    F --> G["6. Petugas menginput kartu kendali di OPAC<br/>1 menit"]
    G --> H(["7. Selesai"])
```

### Alur B: Pengembalian Buku
```mermaid
flowchart TD
    A(["Mulai"]) --> B["1. Pemustaka menyerahkan buku dan menyebutkan nama peminjam<br/>1 menit"]
    B --> C["2. Petugas mencari kartu kendali pada kotak kartu<br/>1 menit"]
    C --> D["3. Petugas mencocokkan nomor inventaris kartu kendali dengan buku<br/>1 menit"]
    D --> E["4. Petugas memeriksa tanggal jatuh tempo dan denda<br/>1 menit"]
    E --> F{"5. Ada denda keterlambatan?<br/>1 menit"}
    F -- "Ya" --> G["6. Bayar denda dan catat di buku denda<br/>2 menit"]
    F -- "Tidak" --> H
    G --> H["7. Petugas memaraf kolom tanggal kembali<br/>1 menit"]
    H --> I["8. Petugas menyerahkan kembali KTM/KTP<br/>1 menit"]
    I --> J["9. Petugas memperbarui status di OPAC menjadi dikembalikan<br/>2 menit"]
    J --> K(["Selesai"])
```

## FAQ

### Umum

### Q: Apa saja layanan sirkulasi buku di UPA. Perpustakaan Polsri?
A: Layanan peminjaman dan pengembalian bahan pustaka (buku). Peminjaman dan pengembalian dicatat melalui sistem otomasi perpustakaan (OPAC).

### Q: Siapa yang bisa meminjam buku di perpustakaan?
A: Pemustaka dari kalangan mahasiswa serta dosen dan tenaga kependidikan (tendik). Peminjam wajib membawa KTM atau identitas lain yang masih berlaku.

### Q: Di mana lokasi dan kontak perpustakaan?
A: UPA. Perpustakaan Polsri berada di Jalan Srijayanegara, Palembang (30139). Telepon 0711-353414, faksimile 0711-355918, situs web http://perpustakaan.polsri.ac.id.

### Q: Jam berapa perpustakaan buka?
A: [VERIFIKASI: jam layanan tidak tercantum dalam SOP]

### Peminjaman Buku

### Q: Bagaimana cara meminjam buku?
A: Cari buku di rak atau lewat katalog digital (OPAC), bawa buku dan KTM/KTP ke meja layanan sirkulasi, lalu petugas memeriksa kondisi buku, memberi stempel batas tanggal kembali, menyerahkan buku, dan mencatat peminjaman di OPAC. KTM/KTP Anda dijaminkan selama buku dipinjam.

### Q: Berapa buku yang boleh dipinjam dan berapa lama?
A: Mahasiswa dapat meminjam 2 buku selama 7 hari. Dosen dan tenaga kependidikan dapat meminjam 3 buku selama 30 hari. Peminjaman dapat diperpanjang 1 kali.

### Q: Dokumen apa yang harus dibawa untuk meminjam buku?
A: KTM (Kartu Tanda Mahasiswa) atau identitas lain yang masih berlaku seperti KTP. Peminjaman wajib menggunakan identitas tersebut.

### Q: Mengapa KTM/KTP saya ditahan saat meminjam?
A: Sesuai SOP, KTM/KTP dijaminkan selama masa peminjaman. Identitas tersebut dikembalikan oleh petugas saat Anda mengembalikan buku.

### Q: Bagaimana cara mencari buku yang ingin dipinjam?
A: Anda dapat mencari secara mandiri di rak buku atau menggunakan katalog digital (OPAC) melalui komputer/gawai. Papan penunjuk arah tersedia di perpustakaan untuk membantu menemukan rak.

### Q: Mengapa petugas memeriksa kondisi fisik buku sebelum dipinjamkan?
A: Pemeriksaan dilakukan untuk memastikan buku tidak rusak dan tidak ada halaman yang hilang sebelum diserahkan kepada pemustaka.

### Q: Apa itu lembar tanggal kembali (date slip)?
A: Lembar yang diberi stempel batas tanggal pengembalian oleh petugas saat peminjaman. Tanggal tersebut juga tercantum pada kartu kendali buku.

### Q: Berapa lama proses peminjaman?
A: Menurut SOP sekitar 10 menit, terdiri atas pencarian buku sekitar 5 menit dan layanan di meja sirkulasi sekitar 5 menit.

### Q: Bagaimana cara memperpanjang peminjaman?
A: Peminjaman dapat diperpanjang 1 kali. [VERIFIKASI: prosedur perpanjangan tidak dijelaskan dalam SOP]

### Pengembalian Buku

### Q: Bagaimana cara mengembalikan buku?
A: Serahkan buku kepada petugas sambil menyebutkan nama peminjam. Petugas mencocokkan kartu kendali dengan buku, memeriksa tanggal jatuh tempo dan denda, memaraf lembar pengembalian, mengembalikan KTM/KTP Anda, lalu memperbarui status di OPAC menjadi dikembalikan.

### Q: Kapan KTM/KTP saya dikembalikan?
A: KTM/KTP diserahkan kembali oleh petugas pada proses pengembalian, setelah denda (jika ada) diselesaikan dan lembar pengembalian diparaf.

### Q: Apakah ada denda jika terlambat mengembalikan buku?
A: Ya. Keterlambatan dikenakan sanksi sesuai ketentuan yang berlaku. Petugas memeriksa tanggal jatuh tempo dan jika ada denda, pemustaka membayar denda dan pembayarannya dicatat dalam buku denda.

### Q: Berapa besar denda keterlambatan?
A: [VERIFIKASI: besaran denda tidak tercantum dalam SOP]

### Q: Bagaimana jika buku rusak atau hilang?
A: Kerusakan atau kehilangan buku dikenakan sanksi sesuai ketentuan yang berlaku. [VERIFIKASI: bentuk sanksi, misalnya penggantian buku atau denda, tidak dijelaskan dalam SOP]

### Q: Apa yang diperiksa petugas saat pengembalian?
A: Petugas mencocokkan nomor inventaris pada kartu kendali dengan nomor inventaris pada buku, memeriksa tanggal jatuh tempo dan ada tidaknya denda, serta memeriksa kondisi fisik buku.

### Q: Berapa lama proses pengembalian?
A: Sekitar 9 menit jika tidak ada denda dan sekitar 11 menit jika ada denda, karena pembayaran dan pencatatan denda memerlukan 2 menit tambahan.

### Q: Bagaimana saya tahu pengembalian sudah tercatat?
A: Petugas memperbarui status peminjaman buku pada sistem OPAC menjadi dikembalikan dan membubuhkan paraf pada kolom tanggal kembali di lembar pengembalian sebagai bukti.

### Q: Ke mana saya melapor jika ada penyimpangan prosedur layanan?
A: Setiap penyimpangan prosedur peminjaman harus dilaporkan kepada atasan langsung petugas dan ditindaklanjuti sesuai ketentuan yang berlaku. Anda dapat menghubungi UPA. Perpustakaan di telepon 0711-353414.
