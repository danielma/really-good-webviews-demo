# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a React Native + Expo mobile browser app that wraps Planning Center Online in a native mobile experience. It provides WebView-based browsing with native navigation controls on iOS and Android.

## Development Commands

```fish
# Start the Expo dev server (pick platform in terminal UI)
bun start

# Platform-specific launch
bun run ios      # iOS Simulator
bun run android  # Android Emulator
bun run web      # Web browser
```

**Note:** Uses Bun as the package manager (`bun install` for dependencies).

## Development Environment

This project uses Nix flakes for environment setup. With direnv installed, the environment activates automatically when entering the directory. The flake provides:
- Bun (package manager)
- Watchman (Metro bundler file watching)
- Android SDK (API 36)
- Xcode integration

## Architecture

**Routing:** Expo Router with file-based routing in `src/app/`
- `_layout.tsx` - Tab layout using `NativeTabs` (native tab bar, not web-based)
- `index.tsx` - Tasks tab (placeholder)
- `browse.tsx` - WebView browser with navigation controls

**Key Patterns:**
- WebView state (canGoBack, canGoForward, URL) tracked via `onNavigationStateChange`
- Bottom navbar with back/forward/menu controls
- SafeAreaView for device notch handling
- SF Symbols via `expo-symbols` for iOS icons

## Code Style

Prettier configured with:
- 4-space indentation
- No semicolons
- Double quotes
- ES5 trailing commas
