# DrizzleWalaClass Setup Note

Date: 2026-04-02

## Step-by-step setup (1, 2, 3...)

1. Created the project folder and opened it in VS Code.

2. Initialized Node project metadata (this created package.json).

3. Added TypeScript config for a Node project (tsconfig.json) with:
- rootDir = src
- outDir = dist
- module = nodenext
- target = esnext
- strict mode enabled
- source maps and declaration files enabled

4. Created source entry file in src/index.ts.

5. Added scripts in package.json:
- build -> tsc -p .
- start -> node dist/index.js
- dev -> tsc-watch --onSuccess "node dist/index.js"

6. Installed Node type definitions:
- package: @types/node (dev dependency)

7. Installed Express:
- command run: pnpm i express

8. Generated build output files (currently visible in src as js/map/d.ts files).

9. Git attempt noted:
- command run: git commit -m"project setup done"
- result: exit code 1 (commit did not complete)

## Commands run (confirmed from terminal context)

1. pnpm i express
2. git commit -m"project setup done" (failed, exit code 1)

## Useful next commands

1. Install missing dev tools (if not already installed):
   pnpm add -D typescript tsc-watch

2. Build project:
   pnpm run build

3. Start compiled server:
   pnpm start

4. Run in dev/watch mode:
   pnpm run dev

5. Check git status before committing again:
   git status
