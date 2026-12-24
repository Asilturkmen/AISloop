// Capture screenshots of web pages for research and review boards.
//
//   node tools/capture.mjs --url <url> --out <path-without-extension>
//        [--widths 1440x900,390x844] [--full] [--scale 2] [--wait 2000]
//        [--el "<css selector>"] [--dark] [--hide "<css selector>,<css selector>"]
//        [--locale tr-TR]
//        [--browser <path>] [--playwright <project folder>]
//
// Writes <out>-<width>.png for each size (or <out>-<width>-el.png with --el) and prints
// one JSON line per shot: file, url, title, font actually used, console errors.
// Third-party screenshots belong in research/_private/ (ignored by git).
import { mkdirSync } from 'node:fs'
import { dirname } from 'node:path'
import { launch, readArgs, toUrl } from './browser.mjs'

const args = readArgs(process.argv.slice(2))
if (!args.url || !args.out) {
  console.error('usage: node tools/capture.mjs --url <url> --out <path> [options]')
  process.exit(2)
}

const widths = (args.widths ?? '1440x900').split(',').map((s) => s.split('x').map(Number))
const scale = Number(args.scale ?? 1)
const wait = Number(args.wait ?? 2000)
mkdirSync(dirname(args.out), { recursive: true })

const browser = await launch(args)
try {
  for (const [width, height] of widths) {
    const ctx = await browser.newContext({
      viewport: { width, height },
      deviceScaleFactor: scale,
      colorScheme: args.dark === 'true' ? 'dark' : 'light',
      isMobile: width < 700,
      hasTouch: width < 700,
      locale: args.locale ?? 'en-US',
    })
    const page = await ctx.newPage()
    const errors = []
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text().slice(0, 200)))
    try {
      await page.goto(toUrl(args.url), { waitUntil: 'domcontentloaded', timeout: 60000 })
      await page.waitForLoadState('load', { timeout: 30000 }).catch(() => {})
      await page.waitForTimeout(wait)
      if (args.hide) {
        await page.addStyleTag({ content: `${args.hide} { display: none !important; }` })
      }
      const info = await page.evaluate(() => {
        const el = document.querySelector('h1, h2, p, li') || document.body
        return {
          title: document.title,
          font: getComputedStyle(el).fontFamily.slice(0, 100),
          loadedFonts: [...new Set([...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family))].slice(0, 6),
        }
      })
      let file = `${args.out}-${width}.png`
      if (args.el) {
        file = `${args.out}-${width}-el.png`
        await page.locator(args.el).first().screenshot({ path: file })
      } else {
        await page.screenshot({ path: file, fullPage: args.full === 'true' })
      }
      console.log(JSON.stringify({ ok: true, file, url: args.url, width, ...info, errors: errors.slice(0, 3) }))
    } catch (e) {
      console.log(JSON.stringify({ ok: false, url: args.url, width, error: e.message.split('\n')[0] }))
    }
    await ctx.close()
  }
} finally {
  await browser.close()
}
