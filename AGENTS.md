# Boodoo Electron Starter - Agent Guidelines

- Keep `contextIsolation: true` and `nodeIntegration: false` in `src/main.ts`.
- Expose only explicit, minimal APIs via `contextBridge` in `src/preload.ts`.
- Import `boodoo/css` and `boodoo` in `src/renderer/main.ts`.
- Run `npm run typecheck` and `npm run build` after changes.

- **Icons**: Always use `haticons` (`<i class="hi-..." aria-hidden="true"></i>`, https://www.npmjs.com/package/haticons) instead of inline `<svg>` or other icon libraries.
