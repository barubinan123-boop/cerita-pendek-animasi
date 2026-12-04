import { mkdirSync, writeFileSync } from 'node:fs'

// Cerita final "Gelas ke-47" — teks ini TIDAK BOLEH diubah:
// isi /output/entry.txt harus tetap 705 karakter / 707 byte.
const STORY = `Selama tujuh tahun, Asep, 34 tahun, penjual es kelapa di stasiun, menjual 47 gelas sehari. Gelas ke-47 selalu tersisa penuh saat ia menutup gerobak, jadi ia meminumnya sendiri, berdiri di bawah papan nama yang catnya mengelupas. Sore ini seorang anak perempuan, Kirana, 7 tahun, membeli gelas ke-47 dan menghabiskannya sampai es terakhir. "Ibu bilang," katanya sambil mengembalikan gelas kosong, "Bapak selalu menyisakan satu untukku." Asep menatap gelang plastik merah di pergelangan Kirana — gelang yang ia belikan di pasar malam, tujuh tahun lalu, untuk perempuan yang pergi tanpa pamit. Ia mengisi satu gelas lagi, memasukkan dua sedotan. "Besok datang lagi ya," katanya. "Gelas ke-47 selalu untukmu."`

// Jalur keluaran yang dinilai: satu file teks UTF-8, 1–1000 karakter.
const OUTPUT_DIR = '/output'
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`

const main = (): void => {
  // Pastikan direktori keluaran ada sebelum menulis (grader menjalankan
  // program di sandbox baru, jadi /output belum tentu tersedia).
  mkdirSync(OUTPUT_DIR, { recursive: true })
  writeFileSync(OUTPUT_FILE, STORY, 'utf8')
  console.log(`Wrote ${OUTPUT_FILE} (${[...STORY].length} characters, ${Buffer.byteLength(STORY, 'utf8')} bytes)`)
}

main()
