import sharp from 'sharp'
import { mkdir, readdir } from 'node:fs/promises'
import path from 'node:path'

const widths = [480, 960, 1600]
const exts = new Set(['.jpg', '.jpeg', '.png', '.webp'])
const photosDir = 'originals'
const dishesDir = 'originals/menu'
const outDir = 'public/images'

async function list(dir) {
  try {
    const entries = await readdir(dir, { withFileTypes: true })
    return entries
      .filter((e) => e.isFile() && exts.has(path.extname(e.name).toLowerCase()))
      .map((e) => e.name)
  } catch {
    return []
  }
}

async function photos() {
  await mkdir(outDir, { recursive: true })
  for (const file of await list(photosDir)) {
    const name = path.parse(file).name
    const input = path.join(photosDir, file)
    for (const w of widths) {
      await sharp(input)
        .rotate()
        .resize({ width: w, withoutEnlargement: true })
        .webp({ quality: 78 })
        .toFile(path.join(outDir, `${name}-${w}.webp`))
    }
    console.log('photo', name)
  }
}

async function dishes() {
  const files = await list(dishesDir)
  if (!files.length) return
  await mkdir(path.join(outDir, 'menu'), { recursive: true })
  for (const file of files) {
    const name = path.parse(file).name
    await sharp(path.join(dishesDir, file))
      .rotate()
      .resize({ width: 800, height: 800, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 82 })
      .toFile(path.join(outDir, 'menu', `${name}.webp`))
    console.log('dish', name)
  }
}

async function share() {
  try {
    await sharp(path.join(photosDir, 'cafe.jpg'))
      .rotate()
      .resize(1200, 630, { fit: 'cover' })
      .jpeg({ quality: 82 })
      .toFile('public/og-image.jpg')
    console.log('og-image')
  } catch {
    return
  }
}

await photos()
await dishes()
await share()