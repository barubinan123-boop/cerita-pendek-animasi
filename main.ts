import { mkdirSync, writeFileSync } from 'node:fs'

const STORY = `Selama tujuh tahun, Asep, 34 tahun, penjual es kelapa di stasiun, menjual 47 gelas sehari. Gelas ke-47 selalu tersisa penuh saat ia menutup gerobak, jadi ia meminumnya sendiri, berdiri di bawah papan nama yang catnya mengelupas. Sore ini seorang anak perempuan, Kirana, 7 tahun, membeli gelas ke-47 dan menghabiskannya sampai es terakhir. "Ibu bilang," katanya sambil mengembalikan gelas kosong, "Bapak selalu menyisakan satu untukku." Asep menatap gelang plastik merah di pergelangan Kirana — gelang yang ia belikan di pasar malam, tujuh tahun lalu, untuk perempuan yang pergi tanpa pamit. Ia mengisi satu gelas lagi, memasukkan dua sedotan. "Besok datang lagi ya," katanya. "Gelas ke-47 selalu untukmu."`

const main = (): void => {
  mkdirSync('/output', { recursive: true })
  writeFileSync('/output/entry.txt', STORY, 'utf8')
  console.log(`Wrote /output/entry.txt (${[...STORY].length} characters, ${Buffer.byteLength(STORY, 'utf8')} bytes)`)
}

main()
