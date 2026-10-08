// Gera os ícones (favicon PNG, apple-touch-icon, PWA) e a imagem de compartilhamento (og-image.jpg, leve para a prévia do WhatsApp).
// Uso: npm run images  (roda depois do optimize-photo, que gera public/images/blanka.jpg)
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';

const CREAM = '#fff7ee';
const INK = '#2a1e3f';
mkdirSync('public/icons', { recursive: true });

const favicon = readFileSync('public/favicon.svg');

/** Ícone com fundo creme e margem (apple-touch e maskable precisam de "área segura"). */
async function paddedIcon(size, padding, file) {
  const inner = Math.round(size * (1 - padding * 2));
  const logo = await sharp(favicon, { density: 600 }).resize(inner, inner).png().toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: CREAM } })
    .composite([{ input: logo, gravity: 'center' }])
    .png()
    .toFile(file);
}

await sharp(favicon, { density: 300 }).resize(48, 48).png().toFile('public/icons/favicon-48.png');
await sharp(favicon, { density: 300 }).resize(96, 96).png().toFile('public/icons/favicon-96.png');

// /favicon.ico (o Google e navegadores antigos procuram nesse caminho): ICO com um PNG 48x48 dentro.
const ico48 = await sharp(favicon, { density: 300 }).resize(48, 48).png().toBuffer();
const icoHeader = Buffer.alloc(22);
icoHeader.writeUInt16LE(1, 2); // tipo: ícone
icoHeader.writeUInt16LE(1, 4); // 1 imagem
icoHeader.writeUInt8(48, 6); // largura
icoHeader.writeUInt8(48, 7); // altura
icoHeader.writeUInt16LE(1, 10); // planos
icoHeader.writeUInt16LE(32, 12); // bits por pixel
icoHeader.writeUInt32LE(ico48.length, 14);
icoHeader.writeUInt32LE(22, 18); // posição do PNG
writeFileSync('public/favicon.ico', Buffer.concat([icoHeader, ico48]));
await sharp(favicon, { density: 600 }).resize(192, 192).png().toFile('public/icons/icon-192.png');
await sharp(favicon, { density: 600 }).resize(512, 512).png().toFile('public/icons/icon-512.png');
await paddedIcon(180, 0.1, 'public/icons/apple-touch-icon.png');
await paddedIcon(512, 0.2, 'public/icons/icon-512-maskable.png');

// ---- og-image 1200x630: foto em círculo + nome e especialidade ----
const W = 1200;
const H = 630;
const PHOTO = 440;
const photo = await sharp('public/images/blanka.jpg')
  .resize(PHOTO, PHOTO)
  .composite([
    {
      input: Buffer.from(
        `<svg width="${PHOTO}" height="${PHOTO}"><circle cx="${PHOTO / 2}" cy="${PHOTO / 2}" r="${PHOTO / 2}" /></svg>`,
      ),
      blend: 'dest-in',
    },
  ])
  .png()
  .toBuffer();

const background = Buffer.from(`
<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="a" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ff9ec7"/><stop offset="1" stop-color="#ff9ec7" stop-opacity="0"/></radialGradient>
    <radialGradient id="b" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffc845"/><stop offset="1" stop-color="#ffc845" stop-opacity="0"/></radialGradient>
    <radialGradient id="c" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#b79cff"/><stop offset="1" stop-color="#b79cff" stop-opacity="0"/></radialGradient>
    <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff7a5c"/><stop offset=".5" stop-color="#ff9ec7"/><stop offset="1" stop-color="#b79cff"/></linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="${CREAM}"/>
  <circle cx="1080" cy="80" r="320" fill="url(#a)" opacity=".55"/>
  <circle cx="760" cy="600" r="300" fill="url(#b)" opacity=".5"/>
  <circle cx="80" cy="560" r="280" fill="url(#c)" opacity=".35"/>
  <circle cx="${W - 80 - PHOTO / 2}" cy="${H / 2}" r="${PHOTO / 2 + 12}" fill="url(#ring)"/>
  <rect x="80" y="150" width="250" height="44" rx="22" fill="#b79cff"/>
  <text x="205" y="179" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="600" fill="${INK}">Terapia do Esquema</text>
  <text x="80" y="290" font-family="Georgia, 'Times New Roman', serif" font-size="78" font-weight="700" fill="${INK}">Blanka</text>
  <text x="80" y="375" font-family="Georgia, 'Times New Roman', serif" font-size="78" font-weight="700" fill="${INK}">Finoketti</text>
  <text x="82" y="432" font-family="Segoe UI, Arial, sans-serif" font-size="30" fill="#5b4e70">Psicóloga · CRP 07/44873</text>
  <text x="82" y="478" font-family="Segoe UI, Arial, sans-serif" font-size="26" fill="#5b4e70">Online e presencial em Santa Cruz do Sul/RS</text>
</svg>`);

await sharp(background)
  .composite([{ input: photo, left: W - 80 - PHOTO, top: (H - PHOTO) / 2 }])
  .jpeg({ quality: 84, mozjpeg: true })
  .toFile('public/og-image.jpg');

console.log('ok: public/icons/* e public/og-image.jpg');
