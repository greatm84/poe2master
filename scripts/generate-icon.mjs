import fs from 'node:fs/promises';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.resolve(__dirname, '../electron');

// Minimal CRC32 for PNG chunks
const CRC_TABLE = new Uint32Array(256);
for (let i = 0; i < 256; i++) {
  let c = i;
  for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
  CRC_TABLE[i] = c >>> 0;
}
function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const typeBuf = Buffer.from(type, 'ascii');
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const crcBuf = Buffer.alloc(4);
  const combined = Buffer.concat([typeBuf, data]);
  crcBuf.writeUInt32BE(crc32(combined), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

function clamp(v, lo = 0, hi = 255) {
  return Math.max(lo, Math.min(hi, Math.round(v)));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

// Render a crisp PoE2 obsidian + ornate gold diamond emblem at size x size
function renderIconRgba(size) {
  const buf = Buffer.alloc(size * size * 4);
  const cx = (size - 1) / 2;
  const cy = (size - 1) / 2;
  const rOuter = size * 0.46;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const nx = (x - cx) / rOuter;
      const ny = (y - cy) / rOuter;
      const dist = Math.hypot(nx, ny);
      const ax = Math.abs(nx);
      const ay = Math.abs(ny);

      // Rounded-square dark obsidian badge
      const rx = Math.max(ax - 0.72, 0);
      const ry = Math.max(ay - 0.72, 0);
      const rr = Math.hypot(rx, ry);
      const bgAlpha = 1 - smoothstep(0.24, 0.28, rr);

      if (bgAlpha <= 0) continue;

      // Dark obsidian gradient background with subtle warm top glow
      const glow = Math.max(0, 1 - Math.hypot(nx, ny + 0.35) * 0.9);
      let r = lerp(11, 26, glow);
      let g = lerp(13, 28, glow);
      let b = lerp(20, 38, glow);

      // Outer bronze/gold bevel border on rounded square
      const borderBand =
        smoothstep(0.18, 0.205, rr) * (1 - smoothstep(0.23, 0.255, rr));
      if (borderBand > 0) {
        const shine = 0.55 + 0.45 * Math.max(0, -ny);
        r = lerp(r, lerp(115, 225, shine), borderBand * 0.95);
        g = lerp(g, lerp(88, 185, shine), borderBand * 0.95);
        b = lerp(b, lerp(44, 108, shine), borderBand * 0.95);
      }

      // Subtle arcane ring behind the diamond
      const ring = smoothstep(0.62, 0.65, dist) * (1 - smoothstep(0.68, 0.71, dist));
      if (ring > 0) {
        r = lerp(r, 175, ring * 0.35);
        g = lerp(g, 138, ring * 0.35);
        b = lerp(b, 72, ring * 0.35);
      }

      // PoE2-style gold diamond / compass star
      const manhattan = ax * 1.15 + ay * 0.85;
      const diamondOuter = 1 - smoothstep(0.67, 0.71, manhattan);
      const diamondInner = 1 - smoothstep(0.46, 0.50, manhattan);
      const diamondRim = Math.max(0, diamondOuter - diamondInner);

      if (diamondRim > 0) {
        const grad = smoothstep(-0.7, 0.7, -ny - nx * 0.35);
        r = lerp(r, lerp(155, 245, grad), diamondRim);
        g = lerp(g, lerp(118, 214, grad), diamondRim);
        b = lerp(b, lerp(58, 132, grad), diamondRim);
      }

      // Inner dark gem recess
      if (diamondInner > 0) {
        const coreGlow = Math.max(0, 1 - dist * 2.1);
        const coreR = lerp(18, 56, coreGlow);
        const coreG = lerp(24, 189, coreGlow);
        const coreB = lerp(38, 248, coreGlow);
        r = lerp(r, coreR, diamondInner * 0.95);
        g = lerp(g, coreG, diamondInner * 0.95);
        b = lerp(b, coreB, diamondInner * 0.95);
      }

      // Four-point inner star spark (gold-white core)
      const starV = (1 - smoothstep(0.0, 0.09, ax)) * (1 - smoothstep(0.0, 0.42, ay));
      const starH = (1 - smoothstep(0.0, 0.42, ax)) * (1 - smoothstep(0.0, 0.09, ay));
      const centerGem = 1 - smoothstep(0.06, 0.14, dist);
      const spark = Math.max(starV, starH, centerGem);
      if (spark > 0) {
        r = lerp(r, 255, spark * 0.92);
        g = lerp(g, 238, spark * 0.92);
        b = lerp(b, 186, spark * 0.92);
      }

      // Small corner cardinal ticks for passive-tree feel
      const diag = Math.abs(ax - ay);
      const tick =
        (1 - smoothstep(0.0, 0.045, diag)) *
        smoothstep(0.46, 0.5, dist) *
        (1 - smoothstep(0.60, 0.64, dist));
      if (tick > 0) {
        r = lerp(r, 232, tick * 0.75);
        g = lerp(g, 198, tick * 0.75);
        b = lerp(b, 118, tick * 0.75);
      }

      const idx = (y * size + x) * 4;
      buf[idx] = clamp(r);
      buf[idx + 1] = clamp(g);
      buf[idx + 2] = clamp(b);
      buf[idx + 3] = clamp(bgAlpha * 255);
    }
  }
  return buf;
}

function encodePng(size, rgba) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0; // compression
  ihdr[11] = 0; // filter
  ihdr[12] = 0; // interlace

  const stride = size * 4;
  const raw = Buffer.alloc((stride + 1) * size);
  for (let y = 0; y < size; y++) {
    const rowStart = y * (stride + 1);
    raw[rowStart] = 0; // filter none
    rgba.copy(raw, rowStart + 1, y * stride, (y + 1) * stride);
  }
  const idat = zlib.deflateSync(raw, { level: 9 });

  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', idat),
    pngChunk('IEND', Buffer.alloc(0)),
  ]);
}

// Wrap PNG frames inside a multi-size Windows ICO container
function buildIco(entries) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // ICO type
  header.writeUInt16LE(entries.length, 4);

  const dirEntries = [];
  let offset = 6 + 16 * entries.length;
  for (const { size, png } of entries) {
    const entry = Buffer.alloc(16);
    entry[0] = size >= 256 ? 0 : size;
    entry[1] = size >= 256 ? 0 : size;
    entry[2] = 0;
    entry[3] = 0;
    entry.writeUInt16LE(1, 4); // planes
    entry.writeUInt16LE(32, 6); // bpp
    entry.writeUInt32LE(png.length, 8);
    entry.writeUInt32LE(offset, 12);
    dirEntries.push(entry);
    offset += png.length;
  }
  return Buffer.concat([header, ...dirEntries, ...entries.map((e) => e.png)]);
}

await fs.mkdir(OUT_DIR, { recursive: true });
const sizes = [16, 32, 48, 64, 256];
const entries = sizes.map((size) => ({
  size,
  png: encodePng(size, renderIconRgba(size)),
}));

const mainPng = entries.find((e) => e.size === 256).png;
const ico = buildIco(entries);

await fs.writeFile(path.join(OUT_DIR, 'icon.png'), mainPng);
await fs.writeFile(path.join(OUT_DIR, 'icon.ico'), ico);
console.log(`Generated electron/icon.png (${mainPng.length}B) and electron/icon.ico (${ico.length}B)`);
