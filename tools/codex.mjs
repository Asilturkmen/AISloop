#!/usr/bin/env node
// Lets Claude work with Codex: it takes the photographs, and it looks at finished screens.
// Needs the Codex CLI, signed in. Nothing to install here.
//   node tools/codex.mjs check
//   node tools/codex.mjs picture pictures/opening.png order.txt [reference.png …]
//   node tools/codex.mjs look [question.txt] screen-1.png [screen-2.png …]
// A picture takes one to three minutes, a look up to five. Two pictures at the same time are fine.
// Orders, references and screens go to OpenAI, on your own Codex plan and with the model you have set there.
import { spawn } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

const [job, ...rest] = process.argv.slice(2)
const stop = (text, code = 2) => { console.error(text); process.exit(code) }
const usage = () => stop(fs.readFileSync(new URL(import.meta.url), 'utf8').split('\n').slice(1, 8).map((l) => l.replace(/^\/\/ ?/, '')).join('\n'))
const windows = process.platform === 'win32'

function codex(args, input = '') {
  return new Promise((done) => {
    // On Windows codex is a .cmd file: it needs a shell, and the shell needs the quotes.
    const p = spawn('codex', windows ? args.map((a) => (/[\s&()]/.test(a) ? `"${a}"` : a)) : args, { shell: windows })
    let out = ''
    p.stdout.on('data', (d) => { out += d })
    p.stderr.on('data', (d) => { out += d })
    p.on('error', () => done({ code: 127, out }))
    p.on('close', (code) => done({ code, out }))
    p.stdin.on('error', () => {})
    p.stdin.end(input)
  })
}
// Codex says in its own words what went wrong, for example when a usage limit ends. Pass that on.
const reason = (out) => {
  const lines = out.split('\n').map((l) => l.trim()).filter(Boolean)
  return lines.filter((l) => /usage limit|try again|not logged in|login|unauthori[sz]ed|error/i.test(l)).slice(-3).join('\n') || lines.slice(-3).join('\n')
}
async function run(args, input) {
  const last = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'aisloop-')), 'answer.txt')
  const r = await codex(['exec', ...args, '--skip-git-repo-check', '-o', last, '-'], input)
  if (r.code === 127) stop('The Codex CLI is not installed. Without it: "No Codex?" in astra/pictures.md.', 1)
  const answer = fs.existsSync(last) ? fs.readFileSync(last, 'utf8').trim() : ''
  fs.rmSync(path.dirname(last), { recursive: true, force: true })
  return { ...r, answer }
}
const file = (f) => (fs.existsSync(f) ? path.resolve(f) : stop(`No such file: ${f}`))
const isPicture = (f) => /\.(png|jpe?g|webp|gif)$/i.test(f)

if (job === 'check') {
  const v = await codex(['--version'])
  if (v.code) stop('The Codex CLI is not installed.', 1)
  const s = await codex(['login', 'status'])
  console.log(`${v.out.trim()}: ${s.out.trim().split('\n').pop()}`)
  process.exit(s.code ? 1 : 0)
} else if (job === 'picture') {
  const [target, order, ...references] = rest
  if (!target || !order) usage()
  if (!/\.png$/i.test(target)) stop('The picture has to be a .png')
  if (fs.existsSync(target)) stop(`Already there, nothing overwritten: ${target}`)
  const out = path.resolve(target)
  fs.mkdirSync(path.dirname(out), { recursive: true })
  const text = `Use your built-in image generation tool, not a script and not an API.

${fs.readFileSync(file(order), 'utf8').trim()}

One picture. No lettering, logo or watermark in it unless the order asks for that.
Save the finished PNG exactly here: ${out}
Create no other files. Answer with the path only.`
  const r = await run(['-C', path.dirname(out), '--sandbox', 'workspace-write', ...references.flatMap((f) => ['-i', file(f)])], text)
  const b = fs.existsSync(out) ? fs.readFileSync(out) : null
  if (!b || b.readUInt32BE(0) !== 0x89504e47) stop(`No picture. Codex said:\n${r.answer || reason(r.out)}`, 1)
  console.log(`${out}  ${b.readUInt32BE(16)} x ${b.readUInt32BE(20)}`)
} else if (job === 'look') {
  const question = rest.length && !isPicture(rest[0]) ? fs.readFileSync(file(rest.shift()), 'utf8') : ''
  if (!rest.length) usage()
  const ask = `${question.trim()}

Open the pictures and look. If this were your screen, what would you change? The five to eight most important things, in order. For each one: what you see and where, why it bothers you, exactly what you would do. Don't be polite, and don't speak in general. Also say what you would leave alone. Don't change any file.`
  const r = await run(['--sandbox', 'read-only', ...rest.flatMap((f) => ['-i', file(f)])], ask.trim())
  if (!r.answer) stop(`No answer. Codex said:\n${reason(r.out)}`, 1)
  console.log(r.answer)
} else usage()
