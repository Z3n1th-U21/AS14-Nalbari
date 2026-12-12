// One-off: convert the raw WhatsApp product photos into web-ready WebP files.
// Usage: node scripts/optimize-images.mjs <path-to-extracted-photos>
import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const srcDir = process.argv[2]
if (!srcDir) {
  console.error('Usage: node scripts/optimize-images.mjs <photos-folder>')
  process.exit(1)
}
const outDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../src/assets/img')
await mkdir(outDir, { recursive: true })

const f = (t) => `WhatsApp Image 2026-12-12 at ${t}.jpeg`

// crop = { left, top, width, height } in source pixels (sources are 960x1280)
const jobs = [
  { src: f('1.55.05 PM (1)'), out: 'store-wall' },
  { src: f('1.55.05 PM (1)'), out: 'jackets', crop: { left: 130, top: 40, width: 600, height: 600 } },
  { src: f('1.55.20 PM (1)'), out: 'jeans-indigo-wide' },
  { src: f('1.55.20 PM'), out: 'jeans-charcoal' },
  { src: f('1.55.21 PM (1)'), out: 'jeans-black' },
  { src: f('1.55.21 PM (2)'), out: 'jeans-vintage' },
  { src: f('1.55.21 PM'), out: 'trousers-black' },
  { src: f('1.55.22 PM (1)'), out: 'tee-fang-red' },
  { src: f('1.55.22 PM'), out: 'tee-fang-black', crop: { left: 0, top: 0, width: 960, height: 900 } },
  { src: f('1.55.23 PM (1)'), out: 'tee-hang-sage' },
  { src: f('1.55.23 PM (2)'), out: 'cargo-olive' },
  { src: f('1.55.23 PM'), out: 'tee-hanging-on' },
  { src: f('1.55.24 PM (1)'), out: 'tee-back-from-the-dead', crop: { left: 0, top: 80, width: 960, height: 1040 } },
  { src: f('1.55.24 PM'), out: 'trousers-olive' },
  { src: f('1.55.25 PM (1)'), out: 'fit-check-denim' },
  { src: f('1.55.25 PM (2)'), out: 'jeans-indigo-straight' },
  { src: f('1.55.25 PM'), out: 'tee-acid-graphic' },
  { src: f('1.55.26 PM (1)'), out: 'shirt-navy-long' },
  { src: f('1.55.26 PM (2)'), out: 'shirt-navy-check' },
  { src: f('1.55.27 PM (1)'), out: 'shirt-maroon-check' },
  { src: f('1.55.28 PM (1)'), out: 'shirt-earth-check' },
  { src: f('1.55.28 PM'), out: 'shirt-rust', crop: { left: 0, top: 0, width: 960, height: 1130 } },
]

for (const job of jobs) {
  let img = sharp(path.join(srcDir, job.src)).rotate()
  if (job.crop) img = img.extract(job.crop)
  await img
    .resize({ width: 960, height: 960, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 72 })
    .toFile(path.join(outDir, `${job.out}.webp`))
  console.log('✓', job.out)
}
