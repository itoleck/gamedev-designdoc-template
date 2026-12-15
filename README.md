# GDD Forge — Video Game Design Document & AI Prompt Builder

An interactive, fill-in-the-blank HTML template repository for crafting a complete **Video Game Design Document (GDD)** ready to paste straight into an AI model (Google Gemini, OpenAI, Claude, or coding agents) to design or prototype your game.

**Live App:** [https://itoleck.github.io/gamedev-designdoc-template/](https://itoleck.github.io/gamedev-designdoc-template/)

## Features

- **Start Simple & Fill-in-the-Blank Pitch**: Enter a game name — or hit **Randomize** powered by **Google Gemini**, **OpenAI**, **Anthropic Claude**, or the **Built-in Offline Randomizer** — and fill in the inline elevator pitch.
- **Dimension & Perspective**: Choose `2D`, `2.5D / Isometric`, `3D`, `Text-Based`, `VR / AR`, or `Hybrid` plus camera perspective.
- **Visual Graphics Style Gallery**: Browse 13 illustrated graphics previews with full-size inspection lightbox:
  - Atari 2600 Era, 8-Bit Retro (NES), 16-Bit Pixel Art (SNES), Modern HD-2D Pixel, 2D Hand-Drawn Sprite, 2D Vector / Minimalist, 3D Low-Poly Retro, 3D Cel-Shaded / Toon, Voxel 3D, Stylized Painterly 3D, Photorealistic 3D, Text / ASCII / Terminal, and Papercraft / Clay Diorama — plus an interactive **Graphics Technology & Rendering Word Cloud** (Ray Traced, Global Illumination, PBR Shaders, Path Tracing, Volumetric Fog, CRT Scanlines, and more) and custom style notes.
- **Visual Style, Mood & Color Palette Builder**: Pick aesthetic tags, apply curated palettes, or customize all 5 palette swatches (`Primary`, `Secondary`, `Accent`, `Background`, `UI / Text`) with a live theme preview.
- **Core Game Loop & Mechanics**: Fill in the 5-step loop (`Observe → Core Action → Challenge → Reward → Progression`), win/lose states, and key mechanics — with an **AI Brainstorm Loop** button.
- **Input Types & Control Mapping Table**: Support Keyboard & Mouse, Keyboard Only, Gamepad/Controller, Touch/Mobile, Mouse Only, Text Command Parser, VR Motion, Voice, or custom hardware with an editable control binding table.
- **Image References & Mood Board**: Drag-and-drop local images or paste image URLs with categories and direction notes.
- **Live Markdown & AI Prompt Output**: Toggle between a **Ready-to-Paste AI Build Prompt** and a **Clean GDD Markdown** document, preview rendered Markdown live, copy to clipboard, download `.md`, or save/reload editable `.json` drafts.

## Quick Start

No build step or dependencies required:

1. Launch the hosted version at [https://itoleck.github.io/gamedev-designdoc-template/](https://itoleck.github.io/gamedev-designdoc-template/), or open `index.html` directly in any modern browser.
2. *(Optional)* Click **AI: Offline** in the top bar to connect your **Google Gemini**, **OpenAI**, or **Anthropic Claude** API key. Keys are stored only in your browser's `localStorage` and sent directly to the provider's official API.
3. Fill out the sections (or pick an example from **Load Example...** or click **🎲 Randomize All**).
4. Click **Copy Markdown Prompt** or **⬇️ .md** to export your Game Design Document.

## Repository Structure

```text
gamedev-designdoc-template/
├── index.html          # Main interactive GDD builder
├── styles.css          # Studio dark-slate UI styling
├── data.js             # Graphics styles, palettes, genres, inputs, word banks & presets
├── app.js              # State, AI provider calls, image references & Markdown generator
├── assets/
│   └── graphics/       # Preview artwork for every graphics style
└── README.md
```

## Customizing

To add new graphics styles, color palettes, genres, input methods, or starter presets, edit `data.js` and add any new preview images to `assets/graphics/`.
