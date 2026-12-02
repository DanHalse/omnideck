# OmniDeck

**OmniDeck** is a cross-platform multi-service media hub for **Windows**, **Linux**, and **Android** that keeps you simultaneously signed in to **YouTube, Twitch, Spotify, YouTube Music, and Audible** (plus any custom web apps you add) with instant quick-swap navigation, Unified Custom UI Skins & Media Decks, automatic self-updates (including Zero-APK OTA updates on Android), and uninterrupted background audio.

## Architecture

```text
omnideck/
├── packages/shared/     # Shared TypeScript domain model, default 5 core services, brand SVGs,
│                        # Unified Skin Engine, Power-Ups, layout geometry & hibernation rules
├── apps/desktop/        # Windows & Linux desktop app (Castlabs Widevine Electron + Vite + React + electron-updater)
└── apps/mobile/         # Android app (React Native + Expo SDK 58 + persistent WebView stack + Zero-APK OTA updater)
```

## Features (v1.6.1)

- **Unified Skin Engine & Custom Media Decks**: 5 cross-app skins (`Obsidian`, `OLED Pitch`, `Nord Frost`, `Catppuccin`, `Warm Daylight`) applied across both OmniDeck and embedded apps, plus native **Custom Audible Deck**, **Ambient Music Deck** (with synced lyrics & Anti-Slop AI filter), and **Twitch Multi-Stream Grid** (2–4 live streams).
- **Automatic Self-Updates (Desktop & Zero-APK Android OTA)**: Downloads new desktop releases automatically via `electron-updater` `.blockmap` diffs and delivers instant in-app JS/UI OTA bundle updates on Android without requiring a new APK download.
- **Zero-Cloud PC ↔ Android Wi-Fi Sync & Playback Handoff**: Pair Desktop and Android over your local LAN using a 6-digit PIN to sync skins, Power-Ups, blocklists, notes, and hand off active video/music/audiobook timestamps.
- **Unified Audio Suite (Per-App Mixer, Smart Ducking & 10-Band EQ)**: Control Play/Pause, Previous, Next, Seek, and Thumbs Up/Down globally, smoothly duck music when a video plays, or tune audio with the 10-band Web Audio EQ & loudness compressor.
- **Built-in Network Ad & Tracker Shield + Power-Ups**: O(1) request filter engineered to preserve OAuth logins and Widevine DRM, paired with SponsorBlock, Return YouTube Dislike, DeArrow, 7TV/BTTV/FFZ Twitch emotes + auto Channel Points, Spotify Smart Shuffle Guard, and Audible WhisperSync Flush.
- **Widevine DRM on Windows, Linux & Android**: Powered by **Castlabs Electron for Content Security (`v45.2.1+wvcus`)** on Desktop and protected EME WebViews on Android for Spotify Web Player and Audible Cloud Player.
- **Shared Google Session & 2-Tier Smart Hibernation**: YouTube & YouTube Music share `persist:google` by default, while idle silent tabs soft-throttle after 5m and hibernate losslessly to free RAM.

## Getting Started

```bash
npm install
npm run build:shared
npm run dev:desktop
```

### Automated Releases (Self-Updating Builds)

Pushing a version tag (`v1.1.0`, `v1.2.0`, etc.) triggers [.github/workflows/release.yml](.github/workflows/release.yml) on `windows-latest` and `ubuntu-latest` to build and publish:
- **Windows**: `OmniDeck-Setup-<ver>.exe` (self-updating NSIS installer), `OmniDeck-Portable-<ver>.exe`, `OmniDeck-<ver>-win-x64.zip`, `latest.yml`, `.blockmap`
- **Linux**: `OmniDeck-<ver>-x86_64.AppImage` (self-updating), `OmniDeck-<ver>-amd64.deb`, `latest-linux.yml`

### Packaging Locally

```bash
npm run package:linux   # AppImage & .deb -> apps/desktop/release/
npm run package:win     # NSIS Setup & Portable .exe (run on Windows)
```

### Android Mobile App

```bash
npm run dev:mobile
npx eas-cli build --platform android --profile preview
```

## Desktop Keyboard Shortcuts

| Action | Shortcut |
| --- | --- |
| Quick-swap to App 1–9 | `Ctrl + 1` … `Ctrl + 9` |
| Next / Previous App | `Ctrl + Tab` / `Ctrl + Shift + Tab` |
| Play / Pause Now Playing | `Ctrl + Shift + Space` (or Media Key) |
| Toggle Split-View | `Ctrl + \` |
| Video Picture-in-Picture | `Ctrl + Shift + P` |
| Pin Always on Top | `Ctrl + Shift + T` |
| Toggle Top Bar / Left Sidebar | `Ctrl + Shift + L` |
| Mute / Unmute Active App | `Ctrl + M` |
| Mute All Apps | `Ctrl + Shift + M` |
| Sleep Active App (Free RAM) | `Ctrl + Shift + H` |
| Open Settings | `Ctrl + ,` |
| Manage Apps | `Ctrl + Shift + A` |
