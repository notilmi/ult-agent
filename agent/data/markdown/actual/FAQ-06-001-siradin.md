---
id: FAQ-06-001
category: administration
title: Layanan Persuratan Digital Aplikasi SIRADIN (Sistem Informasi Surat Dinas)
responsible_unit: [VERIFIKASI: unit pengelola SIRADIN]
form_url: [VERIFIKASI: URL halaman login SIRADIN]
source_title: Panduan Penggunaan Aplikasi SIRADIN (Sistem Informasi Surat Dinas)
source_ref: Panduan_SIRADIN_Final.pdf
verified_at: 2026-11-20
status: draft
version: 1
---

## Deskripsi Layanan
SIRADIN adalah aplikasi Sistem Informasi Surat Dinas Politeknik Negeri Sriwijaya (Polsri) untuk mengelola persuratan secara digital: pembuatan surat keluar, penerimaan surat masuk, forward surat, disposisi, paraf, tanda tangan digital, QR Code verifikasi keaslian, dan tracking surat. Menu yang tampil berbeda pada setiap pengguna karena menyesuaikan role, jabatan, dan hak akses. Jika suatu menu tidak tampil di akun Anda, berarti akun Anda tidak memiliki hak akses untuk fitur tersebut.

## Persyaratan
1. Memiliki akun SIRADIN. Login menggunakan NIP atau Email dan Kata Sandi.
2. Mengisi nomor WhatsApp aktif dengan format diawali 08 (10-15 digit, contoh: 081234567890). Nomor ini wajib karena digunakan untuk notifikasi WhatsApp.
3. Untuk membuat surat keluar: file surat utama dalam format PDF (maksimal 2 MB menurut keterangan pada form).
4. Hak akses sesuai role dan jabatan. Menu Disposisi, Approval Disposisi, Izin Paraf, Izin Tanda Tangan, Undangan, Pengumuman, Surat Edaran, Memo, dan Instruksi hanya tersedia bagi pengguna yang berwenang, seperti pimpinan atau pejabat.

## Prosedur Layanan
1. Buka halaman login SIRADIN, masukkan NIP/Email dan Kata Sandi, lalu klik Masuk.
2. Jika muncul popup Lengkapi Data Nomor HP, isi nomor format 08xxxxxxxxxx lalu klik Simpan Nomor HP. Halaman akan dimuat ulang.
3. Pada Dashboard, pilih menu Surat Keluar dan pilih kategori surat (Surat Umum, Dispensasi, Tugas, Rekomendasi, atau Izin/Sakit).
4. Klik Tambah Surat, lalu isi nomor surat, perihal, tujuan surat (jabatan dan user), dan tanggal surat.
5. Upload file surat utama (PDF) dan lampiran tambahan jika ada.
6. Atur tembusan, paraf, tanda tangan digital (pilih jabatan dan nama penandatangan), QR Code, dan waktu pengiriman jika diperlukan.
7. Klik Simpan Draft untuk menyimpan sementara, atau Kirim Surat untuk mengirim.
8. Jika diaktifkan, pejabat terkait memproses surat melalui menu Izin Paraf dan/atau Izin Tanda Tangan.
9. Surat terkirim dan diterima pada menu Surat Masuk penerima. Penerima dapat membuka detail, meneruskan (forward), atau menindaklanjuti disposisi.
10. Pantau perjalanan surat pada menu Tracking Surat Saya, lalu Logout setelah selesai.

## Alur Kerja Pengajuan Surat (Mermaid)

### Alur A: Pembuatan dan Pengiriman Surat Keluar
```mermaid
flowchart TD
    A(["Mulai"]) --> B["Login dengan NIP/Email dan Kata Sandi"]
    B --> C{"Nomor WhatsApp sudah terisi?"}
    C -- "Belum" --> D["Isi nomor HP format 08xxxxxxxxxx lalu Simpan Nomor HP"]
    C -- "Sudah" --> E["Dashboard"]
    D --> E
    E --> F["Buka menu Surat Keluar dan pilih kategori surat"]
    F --> G["Klik Tambah Surat"]
    G --> H["Isi nomor surat, perihal, tujuan surat, dan tanggal surat"]
    H --> I["Upload file surat utama PDF dan lampiran opsional"]
    I --> J{"Perlu tembusan, paraf, tanda tangan digital, atau QR Code?"}
    J -- "Ya" --> K["Atur tembusan, paraf, penandatangan, dan QR Code"]
    J -- "Tidak" --> L{"Simpan Draft atau Kirim Surat?"}
    K --> L
    L -- "Simpan Draft" --> M["Surat tersimpan sebagai draft"]
    M -.-> L
    L -- "Kirim Surat" --> N{"Surat memerlukan paraf?"}
    N -- "Ya" --> O["Pejabat memproses di menu Izin Paraf"]
    O --> P{"Paraf disetujui?"}
    P -- "Tolak Surat" --> X["Surat ditolak"]
    P -- "Setujui dan Berikan Paraf" --> Q
    N -- "Tidak" --> Q{"Surat memerlukan tanda tangan digital?"}
    Q -- "Ya" --> R["Penandatangan memproses di menu Izin Tanda Tangan"]
    R --> S{"Surat ditandatangani?"}
    S -- "Tolak Surat" --> X
    S -- "Tandatangani Surat" --> T
    Q -- "Tidak" --> T["Surat Dikirim ke penerima"]
    T --> U["Surat diterima pada menu Surat Masuk penerima"]
    U --> V["Pembuat memantau status di Tracking Surat Saya"]
    V --> W(["Selesai"])
    X --> V
```

### Alur B: Surat Masuk, Forward, dan Disposisi
```mermaid
flowchart TD
    A(["Surat diterima"]) --> B["Buka menu Surat Masuk"]
    B --> C["Pilih surat lalu klik Lihat Detail"]
    C --> D["Periksa isi surat dan informasi pengirim"]
    D --> E{"Tindak lanjut"}
    E -- "Diteruskan" --> F["Klik Forward Surat"]
    F --> G["Pilih tujuan forward dan isi catatan"]
    G --> H["Klik Kirim Forward"]
    H --> I["Surat diterima pengguna atau jabatan tujuan"]
    E -- "Didisposisikan oleh pimpinan" --> J["Isi tujuan, instruksi, dan catatan disposisi"]
    J --> K{"Disposisi perlu approval?"}
    K -- "Ya" --> L["Pejabat tertentu membuka menu Approval Disposisi"]
    L --> M{"Keputusan"}
    M -- "Reject" --> N["Disposisi ditolak"]
    M -- "Approve" --> O
    K -- "Tidak" --> O["Disposisi masuk ke menu Disposisi Masuk penerima"]
    O --> P["Penerima membaca instruksi dan catatan disposisi"]
    P --> Q["Penerima mengisi catatan dan mengubah status menjadi selesai"]
    Q --> R["Klik Simpan"]
    R --> S(["Selesai"])
```

## FAQ

### Umum dan Hak Akses

### Q: Apa itu SIRADIN?
A: SIRADIN adalah Sistem Informasi Surat Dinas Polsri untuk mengelola persuratan secara digital, mulai dari pembuatan surat, penerimaan surat, disposisi, paraf, tanda tangan digital, hingga tracking surat.

### Q: Mengapa menu di akun saya berbeda dengan akun orang lain?
A: Menu SIRADIN menyesuaikan role, jabatan, dan hak akses setiap pengguna. Jika suatu menu tidak tampil di akun Anda, berarti Anda tidak memiliki hak akses untuk fitur tersebut.

### Q: Menu apa saja yang hanya bisa dipakai pengguna tertentu?
A: Disposisi, Approval Disposisi, Izin Paraf, Izin Tanda Tangan, Undangan, Pengumuman, Surat Edaran, Memo, dan Instruksi hanya dapat digunakan oleh pengguna tertentu, seperti pimpinan atau pejabat yang berwenang.

### Q: Menu Undangan, Pengumuman, Surat Edaran, Memo, dan Instruksi tidak muncul di akun saya. Apakah ada yang salah?
A: Tidak. Menu tersebut hanya tampil bagi pengguna yang memiliki hak akses. Jika Anda merasa seharusnya memiliki akses, hubungi pengelola SIRADIN. [VERIFIKASI: kontak pengelola]

### Login dan Akun

### Q: Bagaimana cara login ke SIRADIN?
A: Buka halaman login SIRADIN, masukkan NIP atau Email dan Kata Sandi, lalu klik Masuk. Jika data benar, Anda akan masuk ke halaman Dashboard.

### Q: Apa yang harus dilakukan jika lupa kata sandi?
A: Klik tautan Lupa Kata Sandi pada halaman login. [VERIFIKASI: langkah lengkap reset kata sandi tidak dijelaskan di panduan]

### Q: Mengapa saya diminta mengisi nomor WhatsApp setelah login?
A: Nomor WhatsApp adalah syarat wajib untuk mengakses SIRADIN dan digunakan untuk menerima notifikasi dari aplikasi.

### Q: Bagaimana format nomor WhatsApp yang benar?
A: Gunakan format yang diawali 08 dengan panjang 10-15 digit, contoh 081234567890. Format +62 tidak diizinkan karena akan menyebabkan error pada API WhatsApp.

### Q: Apa yang terjadi jika saya membatalkan pengisian nomor WhatsApp?
A: Jika Anda mengklik Batal & Keluar, Anda akan keluar dari sistem dan tidak dapat melanjutkan penggunaan aplikasi sampai nomor diisi.

### Surat Keluar

### Q: Bagaimana cara membuat surat keluar?
A: Klik menu Surat Keluar, pilih kategori surat, klik Tambah Surat, isi data surat, upload file surat utama dalam format PDF, lalu klik Simpan Draft atau Kirim Surat.

### Q: Kategori surat apa saja yang tersedia?
A: Surat Umum, Dispensasi, Tugas, Rekomendasi, dan Izin/Sakit.

### Q: Data apa yang wajib diisi pada form surat keluar?
A: Nomor surat, perihal, tujuan surat (jabatan), dan tanggal surat, serta file surat utama berformat PDF. Lampiran tambahan dan tembusan bersifat opsional.

### Q: Berapa ukuran dan format file surat yang bisa diunggah?
A: File surat utama harus berformat PDF dengan ukuran maksimal 2 MB menurut keterangan pada form. Lampiran tambahan bersifat opsional. [VERIFIKASI: format dan batas ukuran lampiran]

### Q: Mengapa tujuan surat saya terkunci hanya untuk Ketua Jurusan?
A: Secara default, surat pribadi (contoh: izin sakit, cuti, dll) hanya dapat ditujukan ke Ketua Jurusan. Centang opsi Buka Semua Tujuan Jabatan jika ingin membuat surat untuk pimpinan lain. Opsi ini wajib disertai pengaturan Izin Tanda Tangan.

### Q: Apa bedanya Simpan Draft dan Kirim Surat?
A: Simpan Draft menyimpan surat tanpa mengirimnya. Kirim Surat memproses surat ke tujuan. Pastikan seluruh pengaturan sudah benar sebelum mengklik Kirim Surat.

### Q: Bisakah surat dikirim pada waktu tertentu?
A: Ya. Pada bagian Pengaturan Waktu Pengiriman, centang Tidak Kirim Sekarang untuk mengatur waktu pengiriman. Surat akan terkirim otomatis sesuai tanggal dan waktu yang ditentukan.

### Q: Bagaimana cara melihat surat keluar yang sudah dibuat dan statusnya?
A: Buka menu Surat Keluar. Daftar menampilkan nomor surat, kategori, tujuan, perihal, pembuat, tanggal, status, dan aksi untuk melihat detail. Gunakan filter berdasarkan kata kunci, periode tanggal, atau status surat untuk mencari surat tertentu.

### Tembusan, Paraf, Tanda Tangan Digital, dan QR Code

### Q: Apa fungsi fitur Tembusan?
A: Tembusan digunakan untuk menambahkan penerima salinan surat. Tembusan bisa lebih dari satu penerima dengan memilih jabatan dan user lalu klik Tambah.

### Q: Kapan fitur Paraf digunakan?
A: Fitur Paraf digunakan jika surat membutuhkan persetujuan dari pejabat tertentu sebelum diproses lebih lanjut.

### Q: Kapan fitur Tanda Tangan Digital digunakan?
A: Digunakan jika surat perlu ditandatangani oleh pejabat atau pimpinan terkait. Pembuat surat harus memilih jabatan penandatangan dan nama penandatangan.

### Q: Siapa identitas yang tercantum pada QR Code surat?
A: Identitas pejabat atau pimpinan yang dipilih sebagai penandatangan, bukan identitas pengguna yang membuat atau mengunggah surat. Fitur ini biasanya dipakai ketika surat dibuat oleh staf tetapi harus ditandatangani secara digital oleh pimpinan yang berwenang.

### Q: Apa fungsi QR Code pada surat?
A: QR Code digunakan untuk verifikasi keaslian surat.

### Q: Bagaimana cara memproses surat yang meminta paraf saya?
A: Buka menu Izin Paraf, pilih surat yang menunggu persetujuan, periksa detail surat, isi catatan jika perlu, lalu klik Setujui & Berikan Paraf atau Tolak Surat.

### Q: Bagaimana cara menandatangani surat secara digital?
A: Buka menu Izin Tanda Tangan, pilih surat pada daftar Perlu Ditandatangani, periksa detail dan file surat, isi catatan jika perlu, lalu klik Tandatangani Surat atau Tolak Surat. Dengan menandatangani, Anda menyatakan surat telah ditinjau dan disetujui, dan nama serta jabatan Anda akan tercantum dalam QR Code surat.

### Q: Apa yang terjadi jika paraf atau tanda tangan ditolak?
A: Pejabat dapat memilih Tolak Surat dan mengisi catatan. [VERIFIKASI: alur perbaikan dan pengiriman ulang surat yang ditolak tidak dijelaskan di panduan]

### Surat Masuk dan Forward

### Q: Bagaimana cara membuka surat masuk?
A: Klik menu Surat Masuk, pilih surat yang ingin dibuka, klik Lihat Detail, lalu periksa isi surat dan informasi pengirim.

### Q: Bagaimana cara meneruskan (forward) surat masuk?
A: Jika Anda memiliki akses, buka detail surat masuk, klik tombol Forward Surat (kuning dengan ikon teruskan), pilih tujuan forward berdasarkan nama jabatan atau nama user, isi catatan jika diperlukan, lalu klik Kirim Forward.

### Q: Di mana riwayat surat yang pernah saya forward?
A: Pada menu Surat Masuk terdapat tab Catatan Forward. [VERIFIKASI: isi tab ini tidak dijelaskan rinci di panduan]

### Disposisi

### Q: Bagaimana cara memproses disposisi yang ditujukan kepada saya?
A: Klik menu Disposisi Masuk, pilih disposisi yang ingin diproses, baca instruksi dan catatan disposisi, isi catatan penerima jika perlu, ubah status menjadi selesai jika sudah ditindaklanjuti, lalu klik Simpan.

### Q: Apa saja tombol pada daftar Disposisi Masuk?
A: Terdapat tombol Respon, Forward, Lihat Bukti, Unduh Bukti, dan Lihat Surat. Status disposisi ditampilkan pada kolom Status, misalnya Pending.

### Q: Bagaimana cara menyetujui atau menolak disposisi?
A: Pengguna dengan role tertentu membuka menu Approval Disposisi, memilih disposisi yang direview, memeriksa tujuan, instruksi, dan catatan, lalu klik Approve untuk menyetujui atau Reject untuk menolak. Catatan approval/reject bersifat opsional.

### Tracking Surat

### Q: Bagaimana cara melacak posisi surat saya?
A: Buka menu Tracking Surat Saya untuk melihat riwayat proses surat secara berurutan beserta waktu dan nama pelaksananya.

### Q: Status apa saja yang bisa dilihat pada tracking?
A: Pengguna dapat mengetahui apakah surat masih dalam proses, sudah dikirim, sudah dibaca, sedang menunggu paraf, menunggu tanda tangan, atau sudah selesai.

### Dokumen Lain dan Logout

### Q: Bagaimana cara membuat Undangan, Pengumuman, Surat Edaran, Memo, atau Instruksi?
A: Alurnya hampir sama untuk kelimanya. Klik menu dokumen yang diinginkan, klik Tambah, isi perihal, tujuan, tanggal, isi, dan penerima, tambahkan tembusan jika perlu, aktifkan paraf atau tanda tangan digital jika perlu, lalu simpan sebagai draft atau kirim. Dokumen yang sudah dibuat dapat dilihat pada daftar menu masing-masing.

### Q: Bagaimana cara logout dari SIRADIN?
A: Klik nama atau ikon pengguna di pojok kanan atas, lalu pilih Logout. Anda akan diarahkan kembali ke halaman login.

### Q: Ke mana saya bertanya jika mengalami kendala di SIRADIN?
A: [VERIFIKASI: kontak resmi helpdesk SIRADIN tidak tercantum di panduan]
