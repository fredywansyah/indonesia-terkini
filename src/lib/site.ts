export const SITE = {
  name: 'Indonesia Terkini',
  tagline: 'Berita jernih, cepat, dan relevan untuk generasi produktif Indonesia.',
  description: 'Portal berita Indonesia Terkini: politik, ekonomi, teknologi, lokal, olahraga, dan gaya hidup untuk pembaca usia 20–35 tahun.',
  email: 'redaksi@indonesiaterkini.web.id',
};
export const CATEGORIES = [
  { slug: 'politik', name: 'Politik', desc: 'Kebijakan publik, parlemen, dan demokrasi — dijelaskan tanpa gaduh.' },
  { slug: 'ekonomi', name: 'Ekonomi', desc: 'Harga, kerja, bisnis, dan uang Anda: apa yang berubah dan kenapa penting.' },
  { slug: 'teknologi', name: 'Teknologi', desc: 'AI, gawai, platform, dan keamanan digital yang memengaruhi hidup sehari-hari.' },
  { slug: 'lokal', name: 'Lokal', desc: 'Cerita dan layanan publik dari kota dan kabupaten di seluruh Indonesia.' },
  { slug: 'olahraga', name: 'Olahraga', desc: 'Hasil, strategi, dan sisi manusia di balik pertandingan.' },
  { slug: 'gaya-hidup', name: 'Gaya Hidup', desc: 'Kesehatan, karier, relasi, dan cara hidup yang masuk akal.' },
];
export const REGIONS = ['Jakarta','Jawa Barat','Jawa Tengah','Jawa Timur','Sumatra','Kalimantan','Sulawesi','Bali & Nusa Tenggara','Papua & Maluku'];
export const slugify = (s:string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/&/g,'dan').replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'');
export const catName = (slug:string) => CATEGORIES.find(c=>c.slug===slug)?.name || slug;
export const fmtDate = (d:Date) => new Intl.DateTimeFormat('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric',hour:'2-digit',minute:'2-digit',timeZone:'Asia/Jakarta'}).format(d) + ' WIB';
export const fmtShort = (d:Date) => new Intl.DateTimeFormat('id-ID',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit',timeZone:'Asia/Jakarta'}).format(d) + ' WIB';
