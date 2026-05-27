// Run: node gen-icons.js
// Requires: npm install canvas
const { createCanvas } = require('canvas');
const fs = require('fs');

function drawIcon(size) {
  const c = createCanvas(size, size);
  const ctx = c.getContext('2d');
  const s = size / 100;

  // Background
  ctx.fillStyle = '#0a1f0d';
  const r = 20 * s;
  ctx.beginPath();
  ctx.moveTo(r, 0); ctx.lineTo(size - r, 0);
  ctx.quadraticCurveTo(size, 0, size, r);
  ctx.lineTo(size, size - r);
  ctx.quadraticCurveTo(size, size, size - r, size);
  ctx.lineTo(r, size);
  ctx.quadraticCurveTo(0, size, 0, size - r);
  ctx.lineTo(0, r);
  ctx.quadraticCurveTo(0, 0, r, 0);
  ctx.closePath();
  ctx.fill();

  const cx = size / 2, cy = size / 2;

  // Baseball circle
  ctx.beginPath();
  ctx.arc(cx, cy, 36 * s, 0, Math.PI * 2);
  ctx.fillStyle = '#F5C518';
  ctx.fill();
  ctx.strokeStyle = '#c9a000';
  ctx.lineWidth = 1.5 * s;
  ctx.stroke();

  // Left stitch curve
  ctx.beginPath();
  ctx.moveTo(26 * s, 38 * s);
  ctx.quadraticCurveTo(37 * s, 50 * s, 26 * s, 62 * s);
  ctx.strokeStyle = '#cc2200';
  ctx.lineWidth = 3 * s;
  ctx.lineCap = 'round';
  ctx.stroke();

  // Right stitch curve
  ctx.beginPath();
  ctx.moveTo(74 * s, 38 * s);
  ctx.quadraticCurveTo(63 * s, 50 * s, 74 * s, 62 * s);
  ctx.stroke();

  // Stitch marks
  const stitches = [[28,43,36,46],[27,50,36,50],[28,57,36,54],[72,43,64,46],[73,50,64,50],[72,57,64,54]];
  ctx.lineWidth = 1.8 * s;
  stitches.forEach(([x1,y1,x2,y2]) => {
    ctx.beginPath();
    ctx.moveTo(x1*s, y1*s);
    ctx.lineTo(x2*s, y2*s);
    ctx.stroke();
  });

  // Center text
  ctx.fillStyle = '#002200';
  ctx.font = `800 ${14 * s}px -apple-system, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.letterSpacing = `${s}px`;
  ctx.fillText('BB', cx, cy + 2 * s);

  return c.toBuffer('image/png');
}

fs.writeFileSync('android-chrome-192x192.png', drawIcon(192));
fs.writeFileSync('android-chrome-512x512.png', drawIcon(512));
fs.writeFileSync('apple-touch-icon.png', drawIcon(180));
fs.writeFileSync('favicon-32x32.png', drawIcon(32));
fs.writeFileSync('favicon-16x16.png', drawIcon(16));
console.log('Icons generated!');
