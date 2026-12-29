# Scrollback

[![tests](https://github.com/GustavoBarcaro/vite-plugin-scrollback/actions/workflows/testes.yml/badge.svg)](https://github.com/GustavoBarcaro/vite-plugin-scrollback/actions/workflows/testes.yml)

Alt + scroll over a React component and only that component goes back in time. The rest of your app stays as it is.

## Install

```bash
npm i -D vite-plugin-scrollback
```

```ts
// vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import scrollback from 'vite-plugin-scrollback'

export default defineConfig({ plugins: [scrollback(), react()] })
```

Requires Node 22.18+ (or 24.11+) and Vite 6 or newer. Tested on Linux, macOS and Windows.

`scrollback()` goes before `react()`. It only runs in development and is never part of your build.

## Usage

| Gesture | What it does |
|---|---|
| Alt + scroll up | goes back one version |
| Alt + scroll down | goes forward one version |
| Alt + click | writes that version to the file |
| Esc | returns to the current version without writing |
| Move the mouse and Alt + scroll over another component | returns the previous one to its current version and switches to the new one |

If the file changes while you are looking at an old version, the plugin won't overwrite it: it tells you and asks you to scroll again.

## How it works

1. Every file you save is stored in `.scrollback/`, which is kept out of git.
2. The old version of the component is fitted into today's file.
3. If a field or prop was renamed, the plugin learns the change from your history and checks it with TypeScript.
4. It compares the numbers on screen with the ones shown back then.
5. Versions that don't fit are skipped, and the label says how many.

## Limitations

- React with Vite, and code inside `src/`. No Next.js support yet.
- Without TypeScript, the checks are much weaker.
- CSS in separate files doesn't go back with the component.
- A component that moved to another file loses its earlier history.
- History starts when you install the plugin. Older commits are not imported.
- `.scrollback/` holds copies of your code, including parts you have already deleted.
- The on-screen labels are in Portuguese for now.

## License

MIT
