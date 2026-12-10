![ONYKS Chalcedon](/other/banner.png)

Desktop (Tauri) client for ONYKS Bloodstone. It is part of the repository's npm workspace
and uses views, components and stores from `@onyks/shared-ui` (`../shared-ui`).

## Setup

Install dependencies once, from the repository root:

```bash
npm install
```

For desktop development, run from `app/`:

```bash
npm run tauri dev
```

or from the repository root: `npm run dev:app`.

For Android development:

```bash
npm run tauri android init
npm run tauri android dev
```
