import fs from 'fs';
import path from 'path';
import zlib from 'zlib';

function createCrcTable() {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      if (c & 1) c = 0xedb88320 ^ (c >>> 1);
      else c = c >>> 1;
    }
    table[n] = c;
  }
  return table;
}

const crcTable = createCrcTable();
function crc32(buf) {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    crc = crcTable[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function makePng(width, height, r, g, b) {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

  // IHDR
  const ihdrData = Buffer.alloc(13);
  ihdrData.writeUInt32BE(width, 0);
  ihdrData.writeUInt32BE(height, 4);
  ihdrData.writeUInt8(8, 8); // bit depth 8
  ihdrData.writeUInt8(6, 9); // RGBA
  ihdrData.writeUInt8(0, 10);
  ihdrData.writeUInt8(0, 11);
  ihdrData.writeUInt8(0, 12);

  const ihdrChunk = makeChunk('IHDR', ihdrData);

  // Raw image data: filter byte (0) + width * 4 bytes RGBA per scanline
  const scanlineLength = 1 + width * 4;
  const rawData = Buffer.alloc(scanlineLength * height);

  for (let y = 0; y < height; y++) {
    const rowOffset = y * scanlineLength;
    rawData[rowOffset] = 0; // Filter type None
    for (let x = 0; x < width; x++) {
      const pxOffset = rowOffset + 1 + x * 4;
      // Draw rounded rectangle with dark background (#0d1117) and emerald border (#10b981)
      const cx = x - width / 2;
      const cy = y - height / 2;
      const radius = width * 0.45;
      const dist = Math.sqrt(cx * cx + cy * cy);

      if (dist < radius) {
        // Inner icon: gradient or solid emerald
        rawData[pxOffset] = r;
        rawData[pxOffset + 1] = g;
        rawData[pxOffset + 2] = b;
        rawData[pxOffset + 3] = 255;
      } else {
        // Background
        rawData[pxOffset] = 13;
        rawData[pxOffset + 1] = 17;
        rawData[pxOffset + 2] = 23;
        rawData[pxOffset + 3] = 255;
      }
    }
  }

  const deflated = zlib.deflateSync(rawData);
  const idatChunk = makeChunk('IDAT', deflated);
  const iendChunk = makeChunk('IEND', Buffer.alloc(0));

  return Buffer.concat([signature, ihdrChunk, idatChunk, iendChunk]);
}

function makeChunk(type, data) {
  const len = data.length;
  const typeBuf = Buffer.from(type, 'ascii');
  const buf = Buffer.alloc(4 + 4 + len + 4);

  buf.writeUInt32BE(len, 0);
  typeBuf.copy(buf, 4);
  data.copy(buf, 8);

  const crcData = Buffer.concat([typeBuf, data]);
  const crcVal = crc32(crcData);
  buf.writeUInt32BE(crcVal, 8 + len);

  return buf;
}

const publicAssetsDir = path.join(process.cwd(), 'public', 'assets');
fs.mkdirSync(publicAssetsDir, { recursive: true });

// Emerald green brand color: RGB(16, 185, 129)
const png192 = makePng(192, 192, 16, 185, 129);
fs.writeFileSync(path.join(publicAssetsDir, 'icon-192.png'), png192);

const png512 = makePng(512, 512, 16, 185, 129);
fs.writeFileSync(path.join(publicAssetsDir, 'icon-512.png'), png512);

// Favicon 32x32
const faviconPng = makePng(32, 32, 16, 185, 129);
fs.writeFileSync(path.join(process.cwd(), 'public', 'favicon.ico'), faviconPng);

console.log('Icons generated successfully in public/assets and public/favicon.ico');
