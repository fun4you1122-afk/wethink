/* Takes a picture of every drawn screen, for pics.py. Usage: node shoot.mjs */
import { mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'

const { chromium } = createRequire(import.meta.url)('playwright')
const here = fileURLToPath(new URL('.', import.meta.url))
const out = `${here}../work/screens`
mkdirSync(out, { recursive: true })

/** name, width, height, sharpness */
const SCREENS = [['ops', 900, 620, 1.6], ['crm', 440, 560, 1.75], ['erp', 390, 812, 1.4], ['kidi', 940, 680, 1.5], ['parents', 390, 812, 1.4]]

const browser = await chromium.launch()
await Promise.all(SCREENS.map(async ([name, width, height, deviceScaleFactor]) => {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor })
  await page.goto(`file://${here}${name}.html`)
  await page.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map((i) => i.decode())]))
  await page.screenshot({ path: `${out}/${name}.png` })
}))
await browser.close()
