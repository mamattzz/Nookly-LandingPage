# Nookly Landing Page

Official download & product website for **Nookly** — a 100% offline, zero-internet menstrual cycle & biological phase tracker for Android.

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Updating Future APK Releases

Edit [`src/config/release.ts`](./src/config/release.ts) to update the version number, APK download URL (`mamattzz/Nookly.apk`), file size, or SHA-256 checksum.

## Deploying to GitHub Pages

1. Push this folder to `https://github.com/mamattzz/Nookly-LandingPage` (`main` branch).
2. Open **Settings → Pages** in the GitHub repository.
3. Under **Build and deployment**, select **Source: GitHub Actions**.
4. Every push to `main` automatically builds and publishes to `https://mamattzz.github.io/Nookly-LandingPage/`.
