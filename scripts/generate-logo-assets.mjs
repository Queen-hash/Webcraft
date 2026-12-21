// Regenerates every web derivative from the two master logos.
// Run: npm run brand:assets
import { stat } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"
import sharp from "sharp"

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const MASTERS = {
  light: path.join(ROOT, "scripts/brand-source/webcraftlogo-light.png"),
  dark: path.join(ROOT, "scripts/brand-source/webcraftlogo-dark.png"),
}
const OUT = path.join(ROOT, "public/images")
const APP = path.join(ROOT, "src/app")
const MARK_HEIGHT = 360
const TILE_COLOR = "#0f172a"
const ALPHA_THRESHOLD = 8

async function alphaBox(file) {
  const { data, info } = await sharp(file)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true })
  const { width, height, channels } = info
  let left = width
  let top = height
  let right = -1
  let bottom = -1

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      if (data[(y * width + x) * channels + 3] <= ALPHA_THRESHOLD) continue
      if (x < left) left = x
      if (x > right) right = x
      if (y < top) top = y
      if (y > bottom) bottom = y
    }
  }

  if (right < left || bottom < top) {
    throw new Error(`${path.basename(file)} is fully transparent`)
  }

  return { left, top, right, bottom }
}

function union(a, b) {
  const left = Math.min(a.left, b.left)
  const top = Math.min(a.top, b.top)
  return {
    left,
    top,
    width: Math.max(a.right, b.right) - left + 1,
    height: Math.max(a.bottom, b.bottom) - top + 1,
  }
}

async function writeMark(master, crop, name) {
  const file = path.join(OUT, name)
  await sharp(master)
    .ensureAlpha()
    .extract(crop)
    .resize({ height: MARK_HEIGHT, kernel: "lanczos3" })
    .png({ compressionLevel: 9 })
    .toFile(file)
  const { width, height } = await sharp(file).metadata()
  console.log(`  ${name}  ${width}x${height}  ${(await size(file)).toFixed(1)}KB`)
}

async function writeTile(dir, name, px, markHeight) {
  const mark = await sharp(path.join(OUT, "logo-mark-dark.png"))
    .resize({ height: markHeight, kernel: "lanczos3" })
    .png()
    .toBuffer()
  const file = path.join(dir, name)

  await sharp({
    create: { width: px, height: px, channels: 4, background: TILE_COLOR },
  })
    .composite([{ input: mark, gravity: "centre" }])
    .png({ compressionLevel: 9 })
    .toFile(file)

  console.log(`  ${name}  ${px}x${px}  ${(await size(file)).toFixed(1)}KB`)
}

async function size(file) {
  return (await stat(file)).size / 1024
}

const crop = union(await alphaBox(MASTERS.light), await alphaBox(MASTERS.dark))
console.log(`source crop ${crop.left},${crop.top} ${crop.width}x${crop.height}`)
console.log("marks")
await writeMark(MASTERS.light, crop, "logo-mark-light.png")
await writeMark(MASTERS.dark, crop, "logo-mark-dark.png")
console.log("app icons")
await writeTile(APP, "icon.png", 512, 358)
await writeTile(APP, "apple-icon.png", 180, 126)
console.log("public icon")
await writeTile(OUT, "logo-icon.png", 512, 358)
