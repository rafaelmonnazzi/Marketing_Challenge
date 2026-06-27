import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import fs from 'fs';
import zlib from 'zlib';
import {defineConfig} from 'vite';

// Simple CRC32 implementation to make valid PNG chunks
const crcTable: number[] = [];
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) {
    if (c & 1) {
      c = 0xedb88320 ^ (c >>> 1);
    } else {
      c = c >>> 1;
    }
  }
  crcTable[n] = c;
}

function crc32(buf: Buffer): number {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    crc = crcTable[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function makeChunk(type: string, data: Buffer): Buffer {
  const len = data.length;
  const buf = Buffer.alloc(12 + len);
  buf.writeUInt32BE(len, 0);
  buf.write(type, 4, 4);
  data.copy(buf, 8);
  
  const crcData = Buffer.alloc(4 + len);
  crcData.write(type, 0, 4);
  data.copy(crcData, 4);
  const crcVal = crc32(crcData);
  buf.writeUInt32BE(crcVal, 8 + len);
  
  return buf;
}

function generateSolidPNG(width: number, height: number, r: number, g: number, b: number): Buffer {
  const signature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  
  const ihdrData = Buffer.alloc(13);
  ihdrData.writeUInt32BE(width, 0);
  ihdrData.writeUInt32BE(height, 4);
  ihdrData.writeUInt8(8, 8); // bit depth
  ihdrData.writeUInt8(2, 9); // color type (2 = RGB)
  ihdrData.writeUInt8(0, 10); // compression method
  ihdrData.writeUInt8(0, 11); // filter method
  ihdrData.writeUInt8(0, 12); // interlace method
  const ihdrChunk = makeChunk('IHDR', ihdrData);
  
  const rowSize = 1 + width * 3;
  const pixelData = Buffer.alloc(rowSize * height);
  for (let y = 0; y < height; y++) {
    const rowStart = y * rowSize;
    pixelData.writeUInt8(0, rowStart); // Filter type 0
    for (let x = 0; x < width; x++) {
      const pixelStart = rowStart + 1 + x * 3;
      // Beautiful background: emerald green #10b981
      // In the middle, a nice orange slice square #fb923c
      const inMiddleX = x > width * 0.25 && x < width * 0.75;
      const inMiddleY = y > height * 0.25 && y < height * 0.75;
      if (inMiddleX && inMiddleY) {
        pixelData.writeUInt8(251, pixelStart);
        pixelData.writeUInt8(146, pixelStart + 1);
        pixelData.writeUInt8(60, pixelStart + 2);
      } else {
        pixelData.writeUInt8(16, pixelStart);
        pixelData.writeUInt8(185, pixelStart + 1);
        pixelData.writeUInt8(129, pixelStart + 2);
      }
    }
  }
  
  const compressedData = zlib.deflateSync(pixelData);
  const idatChunk = makeChunk('IDAT', compressedData);
  const iendChunk = makeChunk('IEND', Buffer.alloc(0));
  
  return Buffer.concat([signature, ihdrChunk, idatChunk, iendChunk]);
}

function generateScreenshotPNG(width: number, height: number): Buffer {
  const signature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  
  const ihdrData = Buffer.alloc(13);
  ihdrData.writeUInt32BE(width, 0);
  ihdrData.writeUInt32BE(height, 4);
  ihdrData.writeUInt8(8, 8);
  ihdrData.writeUInt8(2, 9);
  ihdrData.writeUInt8(0, 10);
  ihdrData.writeUInt8(0, 11);
  ihdrData.writeUInt8(0, 12);
  const ihdrChunk = makeChunk('IHDR', ihdrData);
  
  const rowSize = 1 + width * 3;
  const pixelData = Buffer.alloc(rowSize * height);
  for (let y = 0; y < height; y++) {
    const rowStart = y * rowSize;
    pixelData.writeUInt8(0, rowStart);
    for (let x = 0; x < width; x++) {
      const pixelStart = rowStart + 1 + x * 3;
      
      let r = 15;
      let g = 23;
      let b = 42;
      
      const isHeader = y > height * 0.05 && y < height * 0.15 && x > width * 0.1 && x < width * 0.9;
      const isCard1 = y > height * 0.25 && y < height * 0.5 && x > width * 0.15 && x < width * 0.85;
      const isCard2 = y > height * 0.55 && y < height * 0.8 && x > width * 0.15 && x < width * 0.85;
      
      if (isHeader) {
        r = 16;
        g = 185;
        b = 129;
      } else if (isCard1) {
        r = 30;
        g = 41;
        b = 59;
      } else if (isCard2) {
        r = 251;
        g = 146;
        b = 60;
      }
      
      pixelData.writeUInt8(r, pixelStart);
      pixelData.writeUInt8(g, pixelStart + 1);
      pixelData.writeUInt8(b, pixelStart + 2);
    }
  }
  
  const compressedData = zlib.deflateSync(pixelData);
  const idatChunk = makeChunk('IDAT', compressedData);
  const iendChunk = makeChunk('IEND', Buffer.alloc(0));
  
  return Buffer.concat([signature, ihdrChunk, idatChunk, iendChunk]);
}

function pwaIconPlugin() {
  return {
    name: 'pwa-icon-plugin',
    buildStart() {
      const publicDir = path.resolve(__dirname, 'public');
      if (!fs.existsSync(publicDir)) {
        fs.mkdirSync(publicDir, { recursive: true });
      }
      
      const icon192 = generateSolidPNG(192, 192, 16, 185, 129);
      const icon512 = generateSolidPNG(512, 512, 16, 185, 129);
      const icon192Maskable = generateSolidPNG(192, 192, 16, 185, 129);
      const icon512Maskable = generateSolidPNG(512, 512, 16, 185, 129);
      
      fs.writeFileSync(path.join(publicDir, 'icon-192.png'), icon192);
      fs.writeFileSync(path.join(publicDir, 'icon-512.png'), icon512);
      fs.writeFileSync(path.join(publicDir, 'icon-192-maskable.png'), icon192Maskable);
      fs.writeFileSync(path.join(publicDir, 'icon-512-maskable.png'), icon512Maskable);

      // Generate Screenshots (1080x1920 for mobile, 1920x1080 for desktop)
      const screenshotMobile = generateScreenshotPNG(1080, 1920);
      const screenshotDesktop = generateScreenshotPNG(1920, 1080);

      fs.writeFileSync(path.join(publicDir, 'screenshot-mobile.png'), screenshotMobile);
      fs.writeFileSync(path.join(publicDir, 'screenshot-desktop.png'), screenshotDesktop);
    }
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), pwaIconPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
