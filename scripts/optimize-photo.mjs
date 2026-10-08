// Gera as versões web da foto do "Sobre mim" a partir do original em assets/photos.
// Uso: npm run images
import sharp from 'sharp';

const input = 'assets/photos/blanka.jpeg';
const output = 'public/images/blanka';
const size = 800; // 2x para a máscara de ~384px

const { width, height } = await sharp(input).metadata();
// Recorte quadrado a partir do topo (rosto + livro) — a foto original é vertical.
const side = Math.min(width, height);
const top = Math.round((height - side) * 0.15);
const base = sharp(input).extract({ left: 0, top, width: side, height: side }).resize(size, size);

await Promise.all([
  base.clone().avif({ quality: 55 }).toFile(`${output}.avif`),
  base.clone().webp({ quality: 78 }).toFile(`${output}.webp`),
  base.clone().jpeg({ quality: 80, mozjpeg: true }).toFile(`${output}.jpg`),
  // Versões menores (mesmo recorte) para o srcset: celular baixa só o tamanho que exibe.
  ...[400, 600].flatMap((w) => [
    base.clone().resize(w, w).avif({ quality: 55 }).toFile(`${output}-${w}.avif`),
    base.clone().resize(w, w).webp({ quality: 78 }).toFile(`${output}-${w}.webp`),
  ]),
]);
console.log(`ok: ${output}.{avif,webp,jpg} (${size}x${size}, recorte a partir de y=${top})`);
