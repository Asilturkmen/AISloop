# Set up Claude Codex Design

For Claude Code, on the user's own computer. They pasted one message and expect you to do the rest. Go through the steps in order, skip what is already done, and run every command yourself. Tell them what you're doing in one short sentence per step, in their language and without jargon. Signing in is the only thing they do.

You aren't Claude Code, or you can't run commands on their computer? Say that the message belongs in [Claude Code](https://claude.com/claude-code), and stop.

## 1. Claude Codex Design in the project

Claude Codex Design belongs in `.claude/skills/codex-design` inside the project they're working in, old or brand new. If you've put it somewhere else, move it there. If the session was started in the home folder or on the desktop, ask which project it's for.

- **There under its earlier name, `.claude/skills/aisloop`:** rename that folder to `codex-design`, change its line in `.gitignore`, then update it as below.
- **New:** `git clone --depth 1 https://github.com/Asilturkmen/claude-codex-design .claude/skills/codex-design`
- **There already, with a `.git` of its own:** `git -C .claude/skills/codex-design pull --ff-only`
- **No git on this computer, or no `.git` in that folder:** unpack `https://github.com/Asilturkmen/claude-codex-design/archive/refs/heads/main.tar.gz` into it without the top folder (`tar xzf … --strip-components=1`), over the old files. Never run git in a folder without its own `.git`: it would work on the user's project instead.

If the project uses git, add `.claude/skills/codex-design/` to its `.gitignore`. These are 26 MB of guide and pictures that don't belong in their history.

## 2. Claude Code

`claude update`. If there's no such command, they use the desktop app, and that updates itself.

## 3. Codex

`codex --version` says if it's there, `codex login status` if somebody is signed in.

**It's missing.** Use OpenAI's own installer. It needs no administrator.

```
# Mac and Linux
curl -fsSL https://chatgpt.com/codex/install.sh | CODEX_NON_INTERACTIVE=1 sh

# Windows
powershell -ExecutionPolicy ByPass -c "irm https://chatgpt.com/codex/install.ps1 | iex"
```

Your session doesn't know the new command yet. On Mac and Linux call it by its path, `~/.local/bin/codex`. In PowerShell put its folder in front, in every command that needs it: `$env:Path = "$env:LOCALAPPDATA\Programs\OpenAI\Codex\bin;$env:Path"`.

**It's too old:** `codex exec --help` doesn't know `--effort`. Then `codex update`.

**Nobody is signed in.** Tell them that a ChatGPT page is about to open in their browser, and that you'll carry on by yourself once they're in. Then run `codex login` in the background, and only once: a second start breaks the first. Show them the address it prints, in case no page opened. It ends by itself, and `codex login status` confirms it. If this machine has no browser, use `codex login --device-auth`.

**Somebody is signed in:** keep that account. If it says `API key`, every picture is billed to that key: ask before you make the first one.

Never ask for a password, a code or a key in the chat, and don't open `~/.codex/auth.json`.

## 4. The first picture

This proves that everything works: the sign-in, their plan and the pictures. It takes about a minute and a little of their ChatGPT allowance. Give the command five minutes.

```
# Mac and Linux
codex exec --sandbox read-only --skip-git-repo-check < .claude/skills/codex-design/first-picture.txt

# Windows, in PowerShell, which has no <
cmd /c "codex exec --sandbox read-only --skip-git-repo-check < .claude\skills\codex-design\first-picture.txt"
```

The answer is the path of a PNG: a pencil with one red end and one blue end. Open it yourself. Only when you've seen the pencil does it work. Then open it on their screen.

## 5. Tell them

Three or four sentences. Claude Codex Design is ready in this project. What is new on their computer. From now on they only say what they want, right here, and you call Codex whenever you need it. Then one example that fits this project, such as "Design the booking page."

## If something is in the way

| What happens | What to do |
|---|---|
| No picture | Read what Codex says. If it can't make pictures at all, it's probably ChatGPT's free plan: pictures in Codex start with Plus. The rest is set up and works, see "No Codex?" in [`astra/pictures.md`](astra/pictures.md) |
| "Usage limit" | It names a time. The setup is done, the picture can wait |
| The installer is blocked | Show them the command, say that it's OpenAI's own installer, and ask them to allow it |
| Codex can't reach the network | Claude Code's sandbox may be on. Ask if you may run `codex` outside it |

## Update, remove

**Update:** they paste the same message again. **Remove:** delete `.claude/skills/codex-design` and its line in `.gitignore`. Codex stays, it's a program of its own.
