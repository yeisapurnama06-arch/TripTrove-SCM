export type Place = { id: string; name: string; area: string; cost: number; hours: string; desc: string; x: number; y: number; img?: string };
// Data dummy lokal — struktur siap diganti API
const RAW: Place[] = [
  { id: "candi-sunrise", name: "Candi Borobudur Sunrise", area: "Magelang", cost: 450000, hours: "04.30–06.30", desc: "Naik ke pelataran candi saat matahari terbit.", x: 40, y: 30 },
  { id: "kopi-lokal", name: "Kopi Lokal Kotabaru", area: "Kotabaru", cost: 60000, hours: "08.00–22.00", desc: "Kedai kopi dengan biji dari petani Kulon Progo.", x: 150, y: 90 },
  { id: "keraton", name: "Keraton Yogyakarta", area: "Kraton", cost: 25000, hours: "08.00–14.00", desc: "Kompleks istana dengan museum dan pertunjukan.", x: 230, y: 60 },
  { id: "malioboro", name: "Jalan Malioboro", area: "Gedongtengen", cost: 150000, hours: "Sepanjang hari", desc: "Belanja batik dan jajan angkringan.", x: 120, y: 140 },
  { id: "prambanan", name: "Candi Prambanan", area: "Sleman", cost: 350000, hours: "06.30–17.00", desc: "Candi Hindu terbesar di Indonesia.", x: 300, y: 120 },
  { id: "tamansari", name: "Taman Sari", area: "Patehan", cost: 15000, hours: "09.00–15.00", desc: "Bekas taman istana dengan lorong bawah tanah.", x: 190, y: 160 },
];
export const PLACES: Place[] = RAW.map((p) => ({ ...p, img: `/places/${p.id}.jpg` }));
export const rupiah = (n: number) => "Rp" + n.toLocaleString("id-ID");
