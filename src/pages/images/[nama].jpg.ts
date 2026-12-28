// Ilustrasi artikel disimpan sebagai SVG berisi JPEG base64 di
// src/assets/ilustrasi/ (bisa di-push sebagai teks), lalu endpoint ini
// mengekstrak JPEG-nya saat build menjadi file .jpg asli di /images/.
// Google News dan Facebook lebih suka JPG daripada SVG.
const berkas = import.meta.glob('../../assets/ilustrasi/*.svg', {
  query: '?raw', import: 'default', eager: true,
}) as Record<string, string>;

const peta = new Map<string, string>();
for (const [path, isi] of Object.entries(berkas)) {
  const nama = path.split('/').pop()!.replace(/\.svg$/, '');
  peta.set(nama, isi);
}

export function getStaticPaths() {
  return [...peta.keys()].map((nama) => ({ params: { nama } }));
}

export async function GET({ params }: any) {
  const isi = peta.get(params.nama);
  const m = isi?.match(/data:image\/jpeg;base64,([A-Za-z0-9+/=]+)/);
  if (!m) return new Response('Not found', { status: 404 });
  const bytes = Buffer.from(m[1], 'base64');
  return new Response(bytes, { headers: { 'Content-Type': 'image/jpeg' } });
}
