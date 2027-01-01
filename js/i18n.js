/* Interface language. English text in the code is the key; ID holds the Indonesian version.
   S.h() translates every label it is given, so pages need no extra calls. What the user wrote goes through S.raw() instead.
   In a key, {n} stands for a number and {} for any text (itself translated if it is a known label). */
(function () {
  'use strict';
  const S = window.Sunny;
  const ID = {
    /* shell ("Minggu" also means Sunday, so a week is "Pekan") */
    'Skip to page': 'Langsung ke halaman', 'Cover': 'Sampul', 'Back to cover': 'Kembali ke sampul', 'Menu': 'Menu', 'Pages': 'Halaman', 'Quick tabs': 'Tab cepat', 'Page tabs': 'Tab halaman', 'Month tabs': 'Tab bulan', 'Months': 'Bulan',
    'Saved': 'Tersimpan', 'Saving...': 'Menyimpan...', 'Not saved': 'Belum tersimpan', 'Not saving': 'Tidak disimpan',
    'Calendar': 'Kalender', 'To-Do': 'Tugas', 'View': 'Tampilan', 'View: {}': 'Tampilan: {}', 'Favorite': 'Favorit', 'Added': 'Ditambah', 'Profile': 'Profil', 'Profile: {}': 'Profil: {}', 'Settings': 'Setelan', 'Settings and backup': 'Setelan dan backup',
    'Add this page to favorites': 'Tambahkan halaman ini ke favorit', 'Remove this page from favorites': 'Hapus halaman ini dari favorit', 'Added to favorites.': 'Ditambahkan ke favorit.', 'Removed from favorites.': 'Dihapus dari favorit.',
    'Close': 'Tutup', 'Dismiss': 'Tutup', 'Done': 'Selesai', 'Cancel': 'Batal', 'Undo': 'Urungkan', 'Delete': 'Hapus', 'Restored.': 'Dikembalikan.', 'Deleted.': 'Dihapus.', 'Deleted': 'Dihapus',
    'Too late to undo: the planner has changed since.': 'Sudah tidak bisa diurungkan karena planner sudah berubah.',

    /* pages */
    'Main Menu': 'Menu Utama', 'Favorites': 'Favorit', 'Year Calendar': 'Kalender Tahunan', '2027 Year Calendar': 'Kalender 2027', 'Year Calendar 2027': 'Kalender 2027', 'Monthly Calendar': 'Kalender Bulanan',
    'To-Do List': 'Daftar Tugas', 'To-Do List!': 'Daftar Tugas!', 'To Do List !': 'Daftar Tugas', 'Daily Routine': 'Rutinitas Harian', 'Daily Routine!': 'Rutinitas Harian!', 'Weekly Checklist': 'Checklist Mingguan',
    'Shopping Stuff': 'Daftar Belanja', 'Shopping Stuff !': 'Daftar Belanja', 'Shopping Stuff!': 'Daftar Belanja!', 'Monthly Finances': 'Keuangan Bulanan', 'Year Overview': 'Ringkasan Tahun',
    'Habit Tracker': 'Pelacak Kebiasaan', 'Habit Tracker!': 'Pelacak Kebiasaan!', 'Habit Tracker !': 'Pelacak Kebiasaan', 'Weekly Habit Tracker': 'Pelacak Kebiasaan', 'Daily Tracker': 'Pelacak Harian',
    'Challenge': 'Tantangan', 'Challenge!': 'Tantangan!', 'Challenge !': 'Tantangan', 'Explore Something New': 'Coba Hal Baru', 'Explore Something New!': 'Coba Hal Baru!', 'Explore New Things': 'Coba Hal Baru', 'Gratitude Log': 'Jurnal Syukur',
    'Book Tracker': 'Rak Buku', 'Book Review': 'Ulasan Buku', 'Movie Tracker': 'Catatan Film', 'Favorite Cast': 'Pemeran Favorit', 'Playlist': 'Playlist', 'Notes': 'Catatan', 'Notes!': 'Catatan!', 'All Notes': 'Semua Catatan', 'Cornell Notes': 'Catatan Cornell', 'Blank Page': 'Halaman Kosong', 'Blank page': 'Halaman kosong',
    'All pages': 'Semua halaman', 'More pages': 'Halaman lain', 'Main pages': 'Halaman utama', 'Favorite pages': 'Halaman favorit', 'Start': 'Mulai', 'Plan': 'Rencana', 'Track': 'Pantau', 'Enjoy': 'Hiburan', 'Write': 'Tulis',
    'Planner of 2027': 'Planner 2027', 'Add your name': 'Tambahkan namamu', 'Open planner': 'Buka planner',
    'Tap the star at the top of any page to add or remove it here.': 'Ketuk bintang di atas halaman mana pun untuk menambah atau menghapusnya di sini.',
    'No favorites yet. Open a page you use often and tap the star at the top.': 'Belum ada favorit. Buka halaman yang sering kamu pakai, lalu ketuk bintang di atas.',

    /* settings, profile, backup */
    'Language': 'Bahasa', 'Help': 'Bantuan', 'Edition': 'Edisi', 'Auto': 'Otomatis', 'Portrait': 'Portrait', 'Landscape': 'Landscape', 'Portrait Edition': 'Edisi Portrait', 'Landscape Edition': 'Edisi Landscape',
    'Follows your screen size': 'Mengikuti ukuran layar', 'A tall book with rings on top': 'Buku tegak dengan ring di atas', 'A wide book with colored tabs': 'Buku lebar dengan tab berwarna', 'Only the look changes. Everything you wrote stays the same.': 'Hanya tampilannya yang berubah. Semua tulisanmu tetap sama.',
    'The menus and buttons change. What you wrote stays as it is.': 'Menu dan tombol berubah. Tulisanmu tetap seperti semula.',
    'Text size': 'Ukuran teks', 'Smaller text': 'Perkecil teks', 'Larger text': 'Perbesar teks',
    'Numbers and currency': 'Angka dan mata uang', 'Number format': 'Format angka', 'Plain: 1,234.50': 'Biasa: 1,234.50', 'Dollar: $1,234.50': 'Dolar: $1,234.50', 'Indonesian rupiah: Rp 1.234,50': 'Rupiah: Rp 1.234,50', '$ dollar': '$ dolar', 'Rp rupiah': 'Rp rupiah',
    'Backup': 'Backup', 'Your planner lives only in this browser (about {n} KB used). Export a backup now and then, and use it to move to another device.': 'Planner ini hanya tersimpan di browser ini (terpakai sekitar {n} KB). Simpan backup sesekali, dan pakai backup itu untuk pindah ke perangkat lain.',
    'Export backup': 'Simpan backup', 'Restore backup': 'Pulihkan backup', 'Backup downloaded.': 'Backup terunduh.', 'Backup restored.': 'Backup dipulihkan.', 'Restore backup?': 'Pulihkan backup?', 'Replace': 'Ganti',
    'Everything currently in this planner will be replaced by the backup.': 'Semua isi planner saat ini akan diganti dengan isi backup.',
    'That is not a Sunny Planner backup file. Nothing was changed.': 'Itu bukan file backup Sunny Planner. Tidak ada yang berubah.',
    'That backup comes from a newer version of the planner. Nothing was changed.': 'Backup itu berasal dari versi planner yang lebih baru. Tidak ada yang berubah.',
    'That file is not readable JSON. Nothing was changed.': 'File itu tidak bisa dibaca. Tidak ada yang berubah.',
    'Start over': 'Mulai dari awal', 'Reset': 'Reset', 'Reset everything': 'Reset semuanya', 'Reset the whole planner?': 'Reset seluruh planner?', 'The planner was reset.': 'Planner sudah direset.',
    'Every page goes back to blank. Export a backup first if you might want anything back.': 'Semua halaman akan kembali kosong. Simpan backup dulu kalau ada yang mungkin masih kamu perlukan.',
    'Everything written in {} goes back to blank. Book Tracker and Book Review share the same books.': 'Semua tulisan di {} akan kembali kosong. Rak Buku dan Ulasan Buku memakai daftar buku yang sama.',
    'Everything written in {} goes back to blank. This clears every event and day note in the year.': 'Semua tulisan di {} akan kembali kosong. Ini menghapus semua acara dan catatan harian selama setahun.',
    'Everything written in {} goes back to blank. This clears every month\'s boxes and all day entries.': 'Semua tulisan di {} akan kembali kosong. Ini menghapus isi semua bulan dan semua catatan harian.',
    'Everything written in {} goes back to blank.': 'Semua tulisan di {} akan kembali kosong.', 'Reset {}?': 'Reset {}?', 'Reset {}': 'Reset {}', '{} was reset.': '{} sudah direset.',
    'My profile': 'Profilku', 'Profile photo': 'Foto profil', 'Name': 'Nama', 'Your name': 'Namamu', 'About me': 'Tentang aku', 'A motto, a goal, anything': 'Moto, tujuan, apa saja', 'Clear profile': 'Hapus profil', 'Profile cleared.': 'Profil dihapus.',
    'Your profile stays in this browser and is included in your backups. It is not an online account.': 'Profilmu tersimpan di browser ini dan ikut masuk ke backup. Ini bukan akun online.',
    'Your saved planner comes from a newer version of this app. It is untouched, and changes made here will not be saved. Reload to get the latest version.': 'Planner tersimpanmu berasal dari versi aplikasi yang lebih baru. Datanya tidak diubah, dan perubahan di sini tidak akan disimpan. Muat ulang untuk mendapat versi terbaru.',
    'Your saved planner could not be read. The original text is kept in this browser under "{}".': 'Planner tersimpanmu tidak bisa dibaca. Teks aslinya disimpan di browser ini dengan nama "{}".',
    'Your saved planner could not be read. It is untouched, and changes made here will not be saved.': 'Planner tersimpanmu tidak bisa dibaca. Datanya tidak diubah, dan perubahan di sini tidak akan disimpan.',
    'This browser\'s storage is full or blocked, so the last change is not saved. Remove some images, or export a backup now.': 'Penyimpanan browser ini penuh atau diblokir, jadi perubahan terakhir belum tersimpan. Hapus beberapa gambar, atau simpan backup sekarang.',

    /* images */
    'Add image: {}': 'Tambah gambar: {}', 'Change image: {}': 'Ganti gambar: {}', 'Choose an image file': 'Pilih file gambar', 'Upload from this device': 'Unggah dari perangkat ini', 'Or use a file in assets/ or a web address': 'Atau pakai file di assets/ atau alamat web', 'assets/user/photo.jpg or https://...': 'assets/user/foto.jpg atau https://...',
    'Use this image': 'Pakai gambar ini', 'Remove image': 'Hapus gambar', 'That file could not be read as an image.': 'File itu tidak bisa dibaca sebagai gambar.', 'Use an assets/ path or an http(s) address.': 'Pakai alamat assets/ atau http(s).',

    /* calendars */
    'Events': 'Acara', 'Event': 'Acara', 'Time': 'Jam', 'Add an event...': 'Tambah acara...', 'Delete event': 'Hapus acara', 'Notes for this day': 'Catatan hari ini', 'Anything to remember about this day': 'Hal yang perlu diingat tentang hari ini', 'Open Daily Routine': 'Buka Rutinitas Harian',
    '{n} event': '{n} acara', '{n} events': '{n} acara', 'has notes': 'ada catatan', '+{n} more': '+{n} lagi', 'Month': 'Bulan', 'Previous month': 'Bulan sebelumnya', 'Next month': 'Bulan berikutnya',
    'To Do': 'Tugas', 'To do': 'Tugas', 'Goals': 'Tujuan', 'Goal': 'Tujuan', 'Overview': 'Ikhtisar', 'Month notes': 'Catatan bulan', 'Month overview': 'Ikhtisar bulan', 'Month sections': 'Bagian bulan', 'Jump to section': 'Lompat ke bagian',

    /* lists */
    'Priority': 'Prioritas', 'Low': 'Rendah', 'Medium': 'Sedang', 'High': 'Tinggi', 'Any priority': 'Semua prioritas', 'Filter by priority': 'Saring prioritas', 'All': 'Semua', 'Open': 'Belum', 'Show': 'Tampilkan', 'To-do': 'Tugas', 'New to-do': 'Tugas baru', 'New idea': 'Ide baru',
    'New thing to try': 'Hal baru untuk dicoba', 'When?': 'Kapan?', 'When or where': 'Kapan atau di mana', 'Nothing here with this filter.': 'Tidak ada yang cocok dengan saringan ini.', '{n} of {n} done': '{n} dari {n} selesai',

    /* daily, weekly */
    'Date:': 'Tanggal:', 'Date': 'Tanggal', 'Previous day': 'Hari sebelumnya', 'Next day': 'Hari berikutnya', 'Day of the week': 'Hari', 'Schedule': 'Jadwal', 'Water tracker:': 'Minum air:', 'Mood:': 'Suasana hati:', 'Mood': 'Suasana hati', 'Happy': 'Senang', 'Laughing': 'Gembira', 'Calm': 'Tenang', 'Upset': 'Kesal',
    'Daily goal:': 'Tujuan hari ini:', 'Daily goal': 'Tujuan hari ini', 'Affirmation:': 'Afirmasi:', 'Affirmation': 'Afirmasi', 'To buy': 'Dibeli', 'To contact': 'Dihubungi', 'To sort': 'Dibereskan', 'Thoughts:': 'Pikiran:', 'Thoughts': 'Pikiran', 'Glass': 'Gelas',
    'Daily Routine, {}': 'Rutinitas Harian, {}', 'Week :': 'Pekan :', 'Week': 'Pekan', 'Add week': 'Tambah pekan', 'Delete this week': 'Hapus pekan ini', 'Week deleted.': 'Pekan dihapus.', 'Week notes': 'Catatan pekan', 'Week goals': 'Tujuan pekan',

    /* shopping, finances */
    'Wishlist for :': 'Wishlist untuk :', 'Wishlist for': 'Wishlist untuk', 'Wishlist': 'Wishlist', 'Item': 'Barang', 'Price': 'Harga', 'Add line': 'Tambah baris', 'Total :': 'Total :', 'Overall total :': 'Total semua :', 'Add wishlist': 'Tambah wishlist', 'Delete this wishlist': 'Hapus wishlist ini', 'Wishlist deleted.': 'Wishlist dihapus.',
    'Previous': 'Sebelumnya', 'Next': 'Berikutnya', 'Month:': 'Bulan:', 'Income sources': 'Sumber pemasukan', 'Amount': 'Jumlah', 'Prioritize things to buy/pay': 'Prioritas beli/bayar', 'Prioritize things to buy or pay': 'Prioritas beli atau bayar', 'Fixed expenses': 'Pengeluaran tetap', 'Additional expenses': 'Pengeluaran lain', 'Budget': 'Anggaran', 'Spent': 'Terpakai',
    'Savings': 'Tabungan', 'Debt': 'Utang', 'Paid': 'Dibayar', 'Total:': 'Total:', 'Total savings:': 'Total tabungan:', 'Total paid:': 'Total dibayar:', 'Total budget': 'Total anggaran', 'Total spent': 'Total terpakai',
    'Highlights': 'Momen', '{} goals': 'Tujuan {}', '{} highlights': 'Momen {}', '{} notes': 'Catatan {}',

    /* trackers, challenge, gratitude */
    'Weekly': 'Mingguan', 'Monthly': 'Bulanan', 'Earlier': 'Lebih awal', 'Later': 'Berikutnya', 'Week of :': 'Pekan :', 'Month :': 'Bulan :', 'Habit': 'Kebiasaan', 'Total': 'Total', 'Daily total': 'Total harian', 'Habit deleted.': 'Kebiasaan dihapus.', 'Habit notes': 'Catatan kebiasaan',
    'Tracking :': 'Yang dilacak :', 'What are you tracking?': 'Apa yang kamu lacak?', 'e.g. read before bed': 'mis. baca sebelum tidur', 'Day': 'Hari', 'Note': 'Catatan', 'Note, day {n}': 'Catatan, hari {n}',
    'Tile color': 'Warna kotak', 'Green': 'Hijau', 'Sage': 'Hijau sage', 'Mustard': 'Mustard', 'Terracotta': 'Terakota', 'Blush': 'Merah muda', 'Sky': 'Biru langit', 'Lilac': 'Lila', 'Sand': 'Pasir', 'Challenge name': 'Nama tantangan', '30-day...': '30 hari...', 'Add 5 tiles': 'Tambah 5 kotak', 'Remove last 5': 'Hapus 5 terakhir', 'Five tiles removed.': 'Lima kotak dihapus.',
    'Tile {n}, done': 'Kotak {n}, selesai', 'Tile {n}, not done': 'Kotak {n}, belum selesai', 'Tile {n} text': 'Teks kotak {n}',
    'Things I\'m grateful for today': 'Hal yang kusyukuri hari ini', 'Tomorrow, I look forward to': 'Besok, aku menantikan', 'Grateful for...': 'Aku bersyukur atas...', 'Tomorrow, I look forward to...': 'Besok, aku menantikan...', 'Day {n}, grateful for': 'Hari {n}, bersyukur atas', 'Day {n}, look forward to': 'Hari {n}, menantikan',

    /* books, movies, cast, playlist */
    'Add a book': 'Tambah buku', 'Book': 'Buku', 'Book cover': 'Sampul buku', 'Title': 'Judul', 'Author': 'Penulis', 'Categories': 'Kategori', 'Status': 'Status', 'To read': 'Ingin dibaca', 'Reading': 'Sedang dibaca', 'Finished': 'Selesai dibaca', 'to read': 'ingin dibaca', 'reading': 'sedang dibaca', 'finished': 'selesai dibaca',
    'Rating': 'Rating', '{n} star': '{n} bintang', '{n} stars': '{n} bintang', 'Spine color': 'Warna buku', 'Color': 'Warna', 'Review notes': 'Catatan ulasan', 'Delete book': 'Hapus buku', 'Book deleted.': 'Buku dihapus.', 'Bookshelf': 'Rak buku', 'Untitled book': 'Buku tanpa judul', 'Empty spot {n}, add a book': 'Tempat kosong {n}, tambah buku', 'Add book': 'Tambah buku',
    '{n} finished, {n} pages read': '{n} selesai, {n} halaman dibaca', '{n} pages': '{n} halaman', 'Book title': 'Judul buku', 'Categories :': 'Kategori :', 'Pages :': 'Halaman :',
    'Tap any blank book on the shelf to add one. Its spine colors in as you go: pale for to read, half for reading, full when finished.': 'Ketuk buku kosong di rak untuk menambah buku. Warnanya mengikuti statusnya: pucat kalau ingin dibaca, setengah kalau sedang dibaca, penuh kalau sudah selesai.',
    'Movie poster': 'Poster film', 'Movie title': 'Judul film', 'Watched': 'Ditonton', 'Movie notes': 'Catatan film', 'Movie deleted.': 'Film dihapus.', 'Add movie': 'Tambah film',
    'Cast photo': 'Foto pemeran', 'Category': 'Kategori', 'Who': 'Siapa', 'Who?': 'Siapa?', 'Card deleted.': 'Kartu dihapus.', 'Add card': 'Tambah kartu', 'New category': 'Kategori baru',
    'Playlist name': 'Nama playlist', 'My...': 'Punyaku...', 'Player': 'Pemutar', 'Track cover': 'Sampul lagu', 'Artist': 'Penyanyi', 'Link': 'Tautan', 'Paste a YouTube, Spotify or other link': 'Tempel tautan YouTube, Spotify, atau lainnya', 'Shuffle': 'Acak', 'Previous track': 'Lagu sebelumnya', 'Next track': 'Lagu berikutnya', 'Play': 'Putar', 'Stop': 'Berhenti', 'Repeat': 'Ulangi', 'Track deleted.': 'Lagu dihapus.', 'Add track': 'Tambah lagu',
    'Add a link to this track first.': 'Tambahkan tautan ke lagu ini dulu.', 'That link needs to start with https://': 'Tautan harus diawali https://', 'End of the playlist.': 'Akhir playlist.', 'Start of the playlist.': 'Awal playlist.',

    /* notes */
    'Previous page': 'Halaman sebelumnya', 'Next page': 'Halaman berikutnya', 'Page {n} of {n}': 'Halaman {n} dari {n}', 'All notes ({n})': 'Semua catatan ({n})', 'Delete page': 'Hapus halaman', 'Page deleted.': 'Halaman dihapus.', 'New': 'Baru', 'New note': 'Catatan baru', 'New page': 'Halaman baru',
    'Paper': 'Kertas', 'Lined': 'Garis', 'Grid': 'Kotak', 'Dots': 'Titik', 'Blank': 'Kosong', 'Note title': 'Judul catatan', 'Topic / Essential Question :': 'Topik / Pertanyaan Utama :', 'Question & Ideas :': 'Pertanyaan & Ide :', 'Notes :': 'Catatan :', 'Summary :': 'Rangkuman :', 'Write anything...': 'Tulis apa saja...',
    'Search notes...': 'Cari catatan...', 'Search notes': 'Cari catatan', 'Kind of note': 'Jenis catatan', 'Cornell': 'Cornell', '{n} note': '{n} catatan', '{n} notes': '{n} catatan', 'No note matches.': 'Tidak ada catatan yang cocok.', 'Nothing written yet. Tap New note to start.': 'Belum ada tulisan. Ketuk Catatan baru untuk mulai.', 'Note deleted.': 'Catatan dihapus.', 'Delete {}': 'Hapus {}',

    /* numbered fields, most general last */
    '{} {n} done': '{} {n} selesai', '{} {n}, {}': '{} {n}, {}', '{} {n}': '{} {n}'
  };
  const MONTHS = {
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    id: ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember']
  };
  const DAYS = {
    en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    id: ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu']
  };

  const escape = (s) => s.replace(/[.*+?^$()|[\]\\/]/g, '\\$&');
  // {n} patterns are tried before {} ones because they say more about what the text is.
  const PATTERNS = Object.entries(ID).filter(([k]) => k.includes('{')).map(([k, v]) => [new RegExp('^' + escape(k).replace(/\{n\}/g, '([\\d.,]+)').replace(/\{\}/g, '(.+?)') + '$'), v, k.replace(/\{n\}/g, '').includes('{}')])
    .sort((a, b) => a[2] - b[2]);

  S.lang = () => (S.state && S.state.settings.lang) || (/^(id|ms|jv|su)\b/i.test(navigator.language || '') ? 'id' : 'en');
  S.raw = (text) => document.createTextNode(text);
  S.t = function (text) {
    if (S.lang() !== 'id' || !/[a-z]/i.test(text)) return text;
    const [, before, core, after] = text.match(/^(\s*)([\s\S]*?)(\s*)$/);
    const key = core.replace(/\u202f!/g, ' !');
    if (Object.prototype.hasOwnProperty.call(ID, key)) return before + ID[key] + after;
    for (const [re, out] of PATTERNS) {
      const m = key.match(re);
      if (!m) continue;
      let i = 0;
      return before + out.replace(/\{n?\}/g, () => S.t(m[++i])) + after;
    }
    return text;
  };
  Object.defineProperties(S, { MONTHS: { get: () => MONTHS[S.lang()] }, DAYS: { get: () => DAYS[S.lang()] } });

  /* Text that lives in index.html. */
  S.translateShell = function () {
    document.documentElement.lang = S.lang();
    document.querySelectorAll('[data-t]').forEach((el) => { el.textContent = S.t(el.dataset.t); });
    document.querySelectorAll('[data-t-label]').forEach((el) => { const t = S.t(el.dataset.tLabel); el.setAttribute('aria-label', t); if (el.title) el.title = t; });
  };
  S.setLang = (v) => { S.state.settings.lang = v; S.save(); S.applySettings(); S.render(true); };
  S.langPick = (after) => S.segments([['id', 'Indonesia'], ['en', 'English']], S.lang(), (v) => { S.setLang(v); if (after) after(); }, 'Bahasa / Language');
})();
