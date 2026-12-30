/* The five scenes as still pictures with a clear background. The page shows
   them where 3D is not available, where the visitor asked for less movement,
   and while the scripts are late. Run it again after a change to scenes.ts or
   stage.ts, or after a new film or picture sheet.

   usage: node stills.mjs [story,...]      (needs Pillow for python3) */
import { execFileSync } from 'node:child_process'
import { createReadStream, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import http from 'node:http'
import { createRequire } from 'node:module'
import { extname, join, normalize } from 'node:path'
import { fileURLToPath } from 'node:url'

const { chromium } = createRequire(import.meta.url)('playwright')
const hero = fileURLToPath(new URL('..', import.meta.url))
const root = join(hero, '../..')
const work = join(hero, 'work')
const out = process.env.OUT || join(root, 'public/hero')
mkdirSync(join(work, 'stills'), { recursive: true })

/* the engine itself, as plain scripts */
execFileSync('npx', ['tsc', '--target', 'es2021', '--module', 'es2022', '--moduleResolution', 'bundler', '--lib', 'es2022,dom,dom.iterable', '--strict',
  '--outDir', join(work, 'js'), 'components/hero/stage.ts', 'components/hero/scenes.ts'], { cwd: root, stdio: 'inherit' })
const stage = join(work, 'js/stage.js')
writeFileSync(stage, readFileSync(stage, 'utf8').replace("from './scenes'", "from './scenes.js'"))

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.webp': 'image/webp', '.mp4': 'video/mp4' }
const server = http.createServer((q, r) => {
  const path = normalize(decodeURIComponent(q.url.split('?')[0]))
  const file = path.startsWith('/hero/') ? join(root, 'public', path) : join(hero, path)
  if (!existsSync(file)) return r.writeHead(404).end()
  r.writeHead(200, { 'content-type': TYPES[extname(file)] || 'application/octet-stream', 'cache-control': 'no-store' })
  createReadStream(file).pipe(r)
}).listen(0, '127.0.0.1')
await new Promise((f) => server.once('listening', f))
const base = `http://127.0.0.1:${server.address().port}`

/** the box the page keeps free for each scene, as in scenes.ts */
const BOX = [[634, 416], [620, 596], [643, 565], [666, 583], [611, 593]]
/** the pictures are this much larger than the box, so the soft shadows are not cut (hero.module.css: -18%, 136%) */
const ROOM = 1.36
const only = process.argv[2] ? process.argv[2].split(',').map(Number) : [0, 1, 2, 3, 4]

const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] })
await Promise.all(only.map(async (n) => {
  const k = 1520 / 2 / ROOM / BOX[n][0], w = BOX[n][0] * k, h = BOX[n][1] * k
  const width = Math.ceil(w * 1.45), height = Math.ceil(h * 1.45)
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 2 })
  // drawing without a graphics card is fine for one picture
  await page.addInitScript(() => {
    const get = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = function (type, a) { if (a) delete a.failIfMajorPerformanceCaveat; return get.call(this, type, a) }
  })
  await page.goto(`${base}/stills/index.html?room=0,0,${w},${h}&k=wide`)
  await page.addStyleTag({ content: 'html,body{background:none!important}' })
  await page.waitForFunction('window.ok===true')
  await page.evaluate((i) => { s.go(i, true) }, n)
  await page.waitForTimeout(1500)
  await page.evaluate(() => { run(0.7) })
  const cw = w * ROOM, ch = h * ROOM
  await page.screenshot({ path: join(work, `stills/${n}.png`), omitBackground: true, clip: { x: (width - cw) / 2, y: (height - ch) / 2, width: cw, height: ch } })
}))
await browser.close()
server.close()

execFileSync('python3', ['-c', `
import sys, os
from PIL import Image
src, out, only = sys.argv[1], sys.argv[2], [int(n) for n in sys.argv[3].split(',')]
for n in only:
    im = Image.open(f'{src}/{n}.png').convert('RGBA')
    for name, w in ((f'still-{n+1}.webp', 1520), (f'still-{n+1}-small.webp', 760)):
        i = im if w == im.width else im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        i.save(f'{out}/{name}', quality=80, alpha_quality=88, method=6)
        print(name, i.size, os.path.getsize(f'{out}/{name}') // 1024, 'KB')
`, join(work, 'stills'), out, only.join(',')], { stdio: 'inherit' })
