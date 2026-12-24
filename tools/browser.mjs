// Finds Playwright and a browser, so that the tools work without an installation where they can.
//
// Playwright: this folder (after `npm install`), then the project you run the tool from, then the
// folder in --playwright or CODEX_DESIGN_PLAYWRIGHT (one that contains node_modules, or node_modules itself).
// Browser: --browser or CAPTURE_BROWSER, then an installed Chrome or Edge, then one that Playwright
// downloaded earlier, then Brave or Chromium.
import { createRequire } from 'node:module'
import { existsSync, readdirSync } from 'node:fs'
import { homedir } from 'node:os'
import { join, resolve, sep } from 'node:path'
import { pathToFileURL } from 'node:url'

export function readArgs(argv) {
  const args = {}
  for (let i = 0; i < argv.length; i++) {
    if (!argv[i].startsWith('--')) continue
    const next = argv[i + 1]
    args[argv[i].slice(2)] = next === undefined || next.startsWith('--') ? 'true' : next
  }
  return args
}

// A path on disk works as an address too: `--url index.html`.
export function toUrl(address) {
  const [, file, rest] = address.match(/^([^?#]*)(.*)$/)
  return !/^[a-z]+:\/\//i.test(address) && existsSync(file) ? pathToFileURL(resolve(file)).href + rest : address
}

function findChromium(folder) {
  const from = [import.meta.url, process.cwd() + sep]
  for (const f of [folder, process.env.CODEX_DESIGN_PLAYWRIGHT]) {
    if (f) from.push(resolve(f).replace(/[\\/]node_modules[\\/]?$/, '') + sep)
  }
  for (const place of from) {
    const require = createRequire(place)
    for (const name of ['playwright-core', 'playwright', '@playwright/test']) {
      try { return require(name).chromium } catch { /* not here, try the next place */ }
    }
  }
  console.error('Playwright not found. Run `npm install` in the tools folder once (one small package, no browser),\nor pass --playwright <a project folder that has it>.')
  process.exit(2)
}

function findBrowser(wanted) {
  if (wanted && !existsSync(wanted)) {
    console.error(`No browser at ${wanted}`)
    process.exit(2)
  }
  const home = homedir(), local = process.env.LOCALAPPDATA ?? join(home, 'AppData/Local')
  const first = (list) => list.find((p) => p && existsSync(p))
  const found = first([
    wanted,
    process.env.CAPTURE_BROWSER,
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    join(local, 'Google/Chrome/Application/chrome.exe'),
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/microsoft-edge',
  ]) ?? downloaded(home, local) ?? first([
    'C:/Program Files/BraveSoftware/Brave-Browser/Application/brave.exe',
    '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/usr/bin/brave-browser', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/snap/bin/chromium',
  ])
  if (found) return found
  console.error('No browser found (Chrome, Edge, Brave or Chromium). Pass --browser <path>.')
  process.exit(2)
}

// Browsers that Playwright keeps in its own cache, the newest first.
function downloaded(home, local) {
  const inside = [
    'chrome-headless-shell-mac-arm64/chrome-headless-shell', 'chrome-headless-shell-mac-x64/chrome-headless-shell',
    'chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing',
    'chrome-mac-x64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing',
    'chrome-mac/Chromium.app/Contents/MacOS/Chromium',
    'chrome-headless-shell-linux64/chrome-headless-shell', 'chrome-linux64/chrome', 'chrome-linux/chrome',
    'chrome-headless-shell-win64/chrome-headless-shell.exe', 'chrome-win64/chrome.exe', 'chrome-win/chrome.exe',
  ]
  const caches = [process.env.PLAYWRIGHT_BROWSERS_PATH, join(home, 'Library/Caches/ms-playwright'), join(home, '.cache/ms-playwright'), join(local, 'ms-playwright')]
  for (const cache of caches) {
    if (!cache || !existsSync(cache)) continue
    const versions = readdirSync(cache).filter((d) => d.startsWith('chromium')).sort((a, b) => b.localeCompare(a, 'en', { numeric: true }))
    for (const version of versions) for (const path of inside) {
      const file = join(cache, version, path)
      if (existsSync(file)) return file
    }
  }
}

export function launch(args) {
  const chromium = findChromium(args.playwright)
  return chromium.launch({ executablePath: findBrowser(args.browser), args: ['--allow-file-access-from-files'] })
}
