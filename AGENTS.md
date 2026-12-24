# Working on LaraLand

What it is, and how to run and deploy it, is in [README.md](README.md).

**Prettier runs once, at commit.** `npm install` sets up a pre-commit hook (Husky,
`.husky/pre-commit`) that formats the staged files with lint-staged, and `.vscode/settings.json`
turns off format on save, so an editor never reformats a file while an agent is editing it. Never
skip the hook with `--no-verify`; if it fails, fix the cause. There's no CI here, so nothing else
checks it.

- **Same error three times? Stop and say so.** When one kind of error keeps coming back in a
  session (a file changed since you read it, a command that keeps failing, a test that keeps timing
  out), stop clearing it one at a time: tell the owner the pattern and its likely cause before
  carrying on. _Why (Dec 20): an editor's format on save kept rewriting files under agents for
  weeks, and every session just re-read and retried without saying anything._
