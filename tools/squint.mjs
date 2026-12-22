// See a screen the way somebody sees it who squints: small, soft, without reading.
//
//   node tools/squint.mjs --url <url> --out <path-without-extension>
//        [--size 1440x900] [--cover x,y,w,h] [--weigh "dates=455,436,42,430; names=599,436,240,430"]
//        [--wait 1000] [--browser "<path to chrome/edge>"]
//
// Writes <out>-small.png: the screen at a quarter of its size, shown enlarged, and beside it
// the same picture with one area covered (--cover), as if you laid a strip of paper on it.
// --weigh prints how heavy each area is in the small picture: the average difference from its
// own background, 0 to 100. Compare areas of the same screen, and the same area before and after.
import { chromium } from 'playwright-core'
import { existsSync, mkdirSync } from 'node:fs'
import { dirname } from 'node:path'

const argv = process.argv.slice(2)
const args = {}
for (let i = 0; i < argv.length; i++) {
  if (!argv[i].startsWith('--')) continue
  const next = argv[i + 1]
  args[argv[i].slice(2)] = next === undefined || next.startsWith('--') ? 'true' : next
}
if (!args.url || !args.out) {
  console.error('usage: node tools/squint.mjs --url <url> --out <path> [--cover x,y,w,h] [--weigh "name=x,y,w,h; ..."]')
  process.exit(2)
}

const executablePath = [
  args.browser,
  process.env.CAPTURE_BROWSER,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  '/usr/bin/google-chrome',
].filter(Boolean).find((p) => existsSync(p))
if (!executablePath) {
  console.error('no Chrome/Edge found; pass --browser <path>')
  process.exit(2)
}

const [width, height] = (args.size ?? '1440x900').split('x').map(Number)
const rect = (s) => s.split(',').map(Number)
const areas = (args.weigh ?? '').split(';').map((s) => s.trim()).filter(Boolean)
  .map((s) => { const [name, r] = s.split('='); return [name.trim(), rect(r)] })
mkdirSync(dirname(args.out), { recursive: true })

const browser = await chromium.launch({ executablePath })
try {
  const page = await browser.newPage({ viewport: { width, height } })
  await page.goto(args.url, { waitUntil: 'load', timeout: 60000 })
  await page.waitForTimeout(Number(args.wait ?? 1000))
  const shot = (await page.screenshot()).toString('base64')

  const show = width >= 1000 ? 2 : 4 // how much larger the small picture is shown
  const w = Math.round(width / 4), h = Math.round(height / 4), n = args.cover ? 2 : 1
  const board = await browser.newPage({ viewport: { width: (w * show + 16) * n - 16, height: h * show } })
  await board.setContent(`<body style="margin:0;background:#777;display:flex;gap:16px">${'<canvas></canvas>'.repeat(n)}`)
  const weights = await board.evaluate(async ({ shot, w, h, show, cover, areas }) => {
    const img = new Image()
    img.src = 'data:image/png;base64,' + shot
    await img.decode()
    const full = document.createElement('canvas')
    full.width = w * 4; full.height = h * 4
    const fx = full.getContext('2d')
    fx.drawImage(img, 0, 0, w * 4, h * 4)
    const src = fx.getImageData(0, 0, w * 4, h * 4).data
    const small = new ImageData(w, h)
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) for (let c = 0; c < 4; c++) {
      let sum = 0
      for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) sum += src[((y * 4 + j) * w * 4 + x * 4 + i) * 4 + c]
      small.data[(y * w + x) * 4 + c] = sum / 16
    }
    const light = (x, y) => { const k = (y * w + x) * 4, d = small.data; return 0.2126 * d[k] + 0.7152 * d[k + 1] + 0.0722 * d[k + 2] }
    document.querySelectorAll('canvas').forEach((el, i) => {
      el.width = w; el.height = h
      el.style.cssText = `width:${w * show}px;height:${h * show}px`
      const cx = el.getContext('2d')
      cx.putImageData(small, 0, 0)
      if (!i || !cover) return
      const [x, y, cw, ch] = cover.map((v) => Math.round(v / 4))
      const k = (Math.max(0, y) * w + Math.max(0, x - 1)) * 4
      cx.fillStyle = `rgb(${small.data[k]},${small.data[k + 1]},${small.data[k + 2]})`
      cx.fillRect(x, y, cw, ch)
    })
    return areas.map(([name, r]) => {
      const [x0, y0, aw, ah] = r.map((v) => v / 4), values = []
      for (let y = Math.ceil(y0); y < Math.min(h, y0 + ah); y++) for (let x = Math.ceil(x0); x < Math.min(w, x0 + aw); x++) values.push(light(x, y))
      const count = {}
      values.forEach((v) => { const b = Math.round(v / 4); count[b] = (count[b] || 0) + 1 })
      const ground = 4 * Object.entries(count).sort((a, b) => b[1] - a[1])[0][0]
      return { area: name, weight: +(values.reduce((t, v) => t + Math.abs(v - ground), 0) / values.length / 2.55).toFixed(1) }
    })
  }, { shot, w, h, show, cover: args.cover ? rect(args.cover) : null, areas })
  await board.waitForTimeout(80)
  await board.screenshot({ path: `${args.out}-small.png` })
  console.log(JSON.stringify({ ok: true, file: `${args.out}-small.png`, weights }))
} finally {
  await browser.close()
}
