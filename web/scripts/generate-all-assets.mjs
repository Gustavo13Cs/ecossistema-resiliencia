import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

// Generate deterministic production brand assets from docs/assets/brand/:
// - safemove-icon.png (1024x1024 RGBA circular mark)
// - safemove-logo-light.png (1024x319 RGBA horizontal lockup)
// - safemove-logo-teal.png (1024x393 RGBA teal banner with inverted circular mark)

const scriptDir = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
const webDir = path.resolve(scriptDir, '..');
const repoRoot = path.resolve(webDir, '..');
const brandDir = path.join(repoRoot, 'docs', 'assets', 'brand');
const webPublic = path.join(webDir, 'public');
const webApp = path.join(webDir, 'app');

const iconSourcePath = path.join(brandDir, 'safemove-icon.png');
const horizLightPath = path.join(brandDir, 'safemove-logo-light.png');
const horizTealPath = path.join(brandDir, 'safemove-logo-teal.png');

const iconMaster = sharp(iconSourcePath).ensureAlpha();

const png512 = await iconMaster.clone().resize(512, 512, { kernel: 'lanczos3' }).png({ compressionLevel: 9 }).toBuffer();
const png192 = await iconMaster.clone().resize(192, 192, { kernel: 'lanczos3' }).png({ compressionLevel: 9 }).toBuffer();
const png48 = await iconMaster.clone().resize(48, 48, { kernel: 'lanczos3' }).png({ compressionLevel: 9 }).toBuffer();
const png32 = await iconMaster.clone().resize(32, 32, { kernel: 'lanczos3' }).png({ compressionLevel: 9 }).toBuffer();
const png16 = await iconMaster.clone().resize(16, 16, { kernel: 'lanczos3' }).png({ compressionLevel: 9 }).toBuffer();

// Apple touch icon: 180x180 solid brand background (#0f766e) with centered 156x156 mark
const appleIconInner = await iconMaster.clone().resize(156, 156, { kernel: 'lanczos3' }).png().toBuffer();
const applePng180 = await sharp({
  create: {
    width: 180,
    height: 180,
    channels: 4,
    background: { r: 15, g: 118, b: 110, alpha: 1 },
  },
})
  .composite([{ input: appleIconInner, left: 12, top: 12 }])
  .png({ compressionLevel: 9 })
  .toBuffer();

// Dark-mode 32x32 icon: extract inverted white circle mark from safemove-logo-teal.png
// and apply a smooth anti-aliased circular mask (radius 109px centered at 109.5, 109.5).
const { data: darkCropRaw, info: darkCropInfo } = await sharp(horizTealPath)
  .extract({ left: 87, top: 87, width: 220, height: 220 })
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

const darkMaskedRaw = Buffer.from(darkCropRaw);
const cx = 109.5;
const cy = 109.5;
const innerRadius = 107.5;
const outerRadius = 109.0;

for (let y = 0; y < darkCropInfo.height; y++) {
  for (let x = 0; x < darkCropInfo.width; x++) {
    const dist = Math.hypot(x - cx, y - cy);
    const idx = (y * darkCropInfo.width + x) * 4 + 3;
    if (dist >= outerRadius) {
      darkMaskedRaw[idx] = 0;
    } else if (dist > innerRadius) {
      const t = 1 - (dist - innerRadius) / (outerRadius - innerRadius);
      const smooth = t * t * (3 - 2 * t);
      darkMaskedRaw[idx] = Math.round(darkMaskedRaw[idx] * smooth);
    }
  }
}

const darkPng32 = await sharp(darkMaskedRaw, {
  raw: {
    width: darkCropInfo.width,
    height: darkCropInfo.height,
    channels: 4,
  },
})
  .resize(32, 32, { kernel: 'lanczos3' })
  .png({ compressionLevel: 9 })
  .toBuffer();

// Horizontal brand lockups for public assets and placeholders
const horizontalPng = await sharp(horizLightPath).ensureAlpha().png({ compressionLevel: 9 }).toBuffer();
const bannerPng = await sharp(horizTealPath).ensureAlpha().png({ compressionLevel: 9 }).toBuffer();
const placeholderLogoPng = await sharp(horizLightPath)
  .ensureAlpha()
  .resize(320, 100, { kernel: 'lanczos3' })
  .png({ compressionLevel: 9 })
  .toBuffer();

// Save PNG assets
fs.writeFileSync(path.join(webPublic, 'logo.png'), png512);
fs.writeFileSync(path.join(webPublic, 'logo-icon.png'), png192);
fs.writeFileSync(path.join(webPublic, 'logo-horizontal.png'), horizontalPng);
fs.writeFileSync(path.join(webPublic, 'logo-banner.png'), bannerPng);
fs.writeFileSync(path.join(webPublic, 'icon.png'), png192);
fs.writeFileSync(path.join(webPublic, 'icon-light-32x32.png'), png32);
fs.writeFileSync(path.join(webPublic, 'icon-dark-32x32.png'), darkPng32);
fs.writeFileSync(path.join(webPublic, 'apple-icon.png'), applePng180);
fs.writeFileSync(path.join(webPublic, 'placeholder-logo.png'), placeholderLogoPng);

fs.writeFileSync(path.join(webApp, 'icon.png'), png192);
fs.writeFileSync(path.join(webApp, 'apple-icon.png'), applePng180);

// Function to build ICO file from PNGs
function buildIco(images) {
  const count = images.length;
  const headerSize = 6;
  const dirEntrySize = 16;
  let offset = headerSize + count * dirEntrySize;

  const header = Buffer.alloc(headerSize);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // 1 = ICO
  header.writeUInt16LE(count, 4);

  const entries = [];
  for (const img of images) {
    const entry = Buffer.alloc(dirEntrySize);
    entry.writeUInt8(img.width >= 256 ? 0 : img.width, 0);
    entry.writeUInt8(img.height >= 256 ? 0 : img.height, 1);
    entry.writeUInt8(0, 2);
    entry.writeUInt8(0, 3);
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(img.buffer.length, 8);
    entry.writeUInt32LE(offset, 12);
    entries.push(entry);
    offset += img.buffer.length;
  }

  return Buffer.concat([header, ...entries, ...images.map((img) => img.buffer)]);
}

const icoBuffer = buildIco([
  { width: 16, height: 16, buffer: png16 },
  { width: 32, height: 32, buffer: png32 },
  { width: 48, height: 48, buffer: png48 },
]);

fs.writeFileSync(path.join(webPublic, 'favicon.ico'), icoBuffer);
fs.writeFileSync(path.join(webApp, 'favicon.ico'), icoBuffer);

// Generate SVG wrappers with embedded lossless PNGs
const iconB64 = png512.toString('base64');
const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="100%" height="100%">
  <image href="data:image/png;base64,${iconB64}" width="512" height="512" />
</svg>
`;
fs.writeFileSync(path.join(webPublic, 'icon.svg'), svgContent, 'utf-8');

const placeholderB64 = placeholderLogoPng.toString('base64');
const placeholderSvgContent = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 100" width="320" height="100">
  <image href="data:image/png;base64,${placeholderB64}" width="320" height="100" />
</svg>
`;
fs.writeFileSync(path.join(webPublic, 'placeholder-logo.svg'), placeholderSvgContent, 'utf-8');

console.log('All SafeMove brand, favicon, and placeholder assets created successfully!');
