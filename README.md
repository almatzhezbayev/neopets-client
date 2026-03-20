# Build `dist` for Chrome

Run these commands from the project root:

```bash
corepack enable
pnpm install
pnpm clean
pnpm build
```

After the build finishes, load this folder in Chrome:

```text
dist
```

Chrome steps:

1. Open `chrome://extensions`
2. Enable `Developer mode`
3. Click `Load unpacked`
4. Select the `dist` folder
