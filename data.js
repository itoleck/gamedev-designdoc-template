/**
 * GDD Forge — Structured Data Catalog & Prompt Word Banks
 * Edit this file to add new graphics styles, palettes, genres, inputs, or presets.
 */

window.GDD_DATA = {
  aiProviders: {
    offline: {
      id: "offline",
      name: "Built-in Randomizer (Offline)",
      shortName: "Offline",
      requiresKey: false,
      defaultModel: "local-generator",
      models: ["local-generator"],
      keyPlaceholder: "No API key needed",
      helpUrl: ""
    },
    google: {
      id: "google",
      name: "Google Gemini",
      shortName: "Google",
      requiresKey: true,
      defaultModel: "gemini-2.5-flash",
      models: ["gemini-2.5-flash", "gemini-2.5-pro", "gemini-2.0-flash"],
      keyPlaceholder: "AIza...",
      helpUrl: "https://aistudio.google.com/apikey"
    },
    openai: {
      id: "openai",
      name: "OpenAI",
      shortName: "OpenAI",
      requiresKey: true,
      defaultModel: "gpt-4o-mini",
      models: ["gpt-4o-mini", "gpt-4.1-mini", "gpt-4o"],
      keyPlaceholder: "sk-...",
      helpUrl: "https://platform.openai.com/api-keys"
    },
    claude: {
      id: "claude",
      name: "Anthropic Claude",
      shortName: "Claude",
      requiresKey: true,
      defaultModel: "claude-sonnet-4-20250514",
      models: ["claude-sonnet-4-20250514", "claude-3-5-haiku-latest"],
      keyPlaceholder: "sk-ant-...",
      helpUrl: "https://console.anthropic.com/settings/keys"
    }
  },

  dimensions: [
    {
      id: "2D",
      name: "2D",
      icon: "🖼️",
      desc: "Flat X/Y plane — side-scrollers, top-down adventures, pixel/sprite worlds"
    },
    {
      id: "2.5D",
      name: "2.5D / Isometric",
      icon: "🔷",
      desc: "Layered depth, isometric projection, or 2D sprites inside 3D environments"
    },
    {
      id: "3D",
      name: "3D",
      icon: "🧊",
      desc: "Full spatial depth with 3D camera, meshes, lighting, and physics"
    },
    {
      id: "Text-Based",
      name: "Text-Based",
      icon: "⌨️",
      desc: "Interactive fiction, MUD/CLI parser, ASCII roguelike, or narrative choices"
    },
    {
      id: "VR / AR",
      name: "VR / AR",
      icon: "🥽",
      desc: "Immersive spatial headset or augmented-reality play space"
    },
    {
      id: "Hybrid",
      name: "Hybrid",
      icon: "✨",
      desc: "Switches between modes (e.g., 2D map + 3D combat, or text + visual panels)"
    }
  ],

  perspectives: [
    "Top-Down",
    "Side-Scroller",
    "Isometric",
    "First-Person",
    "Third-Person",
    "Fixed Single-Screen",
    "Orbital / Tactical",
    "Text Stream / Terminal",
    "Split-Screen"
  ],

  genres: [
    "Action-Adventure",
    "Platformer",
    "Roguelike / Roguelite",
    "RPG",
    "Puzzle",
    "Strategy / Tactics",
    "Survival / Crafting",
    "Metroidvania",
    "Deckbuilder",
    "Arcade / Bullet Hell",
    "Interactive Fiction",
    "Cozy Sim / Management",
    "Horror / Stealth",
    "Racing / Vehicle",
    "Sandbox / Builder",
    "Tower Defense",
    "Mystery / Detective"
  ],

  graphicsStyles: [
    {
      id: "atari",
      name: "Atari 2600 Era",
      era: "Late 70s",
      badge: "Ultra-Retro",
      image: "assets/graphics/atari.jpg",
      summary: "Chunky rectangular pixels, stark black backgrounds, bold primary scanline bands.",
      aiDirective: "Use Atari 2600 aesthetics: ultra-low resolution chunky rectangular pixels, stark solid backgrounds, high-contrast primary color bands, minimal geometric silhouettes, and optional subtle CRT scanline overlay.",
      dimensions: ["2D"]
    },
    {
      id: "8bit",
      name: "8-Bit Retro (NES)",
      era: "1980s",
      badge: "Pixel Classic",
      image: "assets/graphics/8bit.jpg",
      summary: "Crisp 8x8 / 16x16 tiles, limited 3–4 color per sprite palettes, punchy readability.",
      aiDirective: "Use authentic 8-bit NES-era pixel art: crisp nearest-neighbor scaling (no anti-aliasing), 16x16 tile grids, restricted per-sprite palettes (3-4 colors + transparency), and bold iconic silhouettes.",
      dimensions: ["2D"]
    },
    {
      id: "16bit",
      name: "16-Bit Pixel Art (SNES)",
      era: "1990s",
      badge: "Rich Pixel",
      image: "assets/graphics/16bit.jpg",
      summary: "Lush multi-layered parallax backgrounds, expressive shading, vibrant 16-bit sprites.",
      aiDirective: "Use 16-bit SNES/Genesis-era pixel art: rich color ramps with dithering and hue-shifted shading, multi-layer parallax scrolling backdrops, expressive multi-frame animations, and detailed tilesets.",
      dimensions: ["2D", "2.5D"]
    },
    {
      id: "hd2d",
      name: "Modern HD-2D Pixel",
      era: "Modern Retro",
      badge: "2.5D Lit",
      image: "assets/graphics/hd2d.jpg",
      summary: "Crisp pixel sprites set in 3D-lit dioramas with bloom, dynamic shadows, and tilt-shift.",
      aiDirective: "Use HD-2D visuals: crisp pixel-art billboard sprites placed inside 3D-lit environments with real-time shadows, warm volumetric lighting, particle glow, water reflections, and subtle tilt-shift depth of field.",
      dimensions: ["2.5D", "2D", "3D"]
    },
    {
      id: "2d-sprite",
      name: "2D Hand-Drawn Sprite",
      era: "Indie Illustrated",
      badge: "Inked 2D",
      image: "assets/graphics/2d-sprite.jpg",
      summary: "Expressive hand-inked outlines, painterly layered backgrounds, fluid frame animation.",
      aiDirective: "Use 2D hand-drawn illustrated sprite artwork: crisp ink outlines, painterly atmospheric layers, expressive character proportions, and fluid frame-by-frame or skeletal 2D animations.",
      dimensions: ["2D"]
    },
    {
      id: "vector",
      name: "2D Vector / Minimalist",
      era: "Geometric",
      badge: "Clean UI",
      image: "assets/graphics/vector.jpg",
      summary: "Sharp bezier curves, bold flat/gradient shapes, crisp geometry and neon/matte accents.",
      aiDirective: "Use clean 2D vector and geometric minimalist graphics: sharp scalable paths, crisp silhouettes, smooth gradients, restrained color blocking, and snappy procedural motion.",
      dimensions: ["2D"]
    },
    {
      id: "lowpoly",
      name: "3D Low-Poly Retro",
      era: "PS1 / Faceted",
      badge: "Faceted 3D",
      image: "assets/graphics/lowpoly.jpg",
      summary: "Visible triangular facets, flat or crisp retro textures, charming geometric 3D forms.",
      aiDirective: "Use stylized 3D low-poly graphics: deliberately visible faceted geometry, flat-shaded or crisp low-res pixel textures, clean silhouettes, and atmospheric distance fog.",
      dimensions: ["3D", "2.5D"]
    },
    {
      id: "cel-shaded",
      name: "3D Cel-Shaded / Toon",
      era: "Anime / Comic",
      badge: "Toon 3D",
      image: "assets/graphics/cel-shaded.jpg",
      summary: "Stepped hard-edge shading, bold ink outlines, vibrant cartoon/anime lighting.",
      aiDirective: "Use 3D cel-shaded (toon) rendering: quantized 2-3 band lighting ramps, crisp inverted-hull or post-process ink outlines, vivid saturated albedo colors, and stylized VFX ribbons.",
      dimensions: ["3D"]
    },
    {
      id: "voxel",
      name: "Voxel 3D",
      era: "Volumetric Cubes",
      badge: "Block World",
      image: "assets/graphics/voxel.jpg",
      summary: "Worlds and characters built from tiny crisp 3D cubes with warm ambient occlusion.",
      aiDirective: "Use voxel 3D art direction (MagicaVoxel aesthetic): all terrain, props, and characters built on a uniform volumetric cube grid with soft global-illumination/AO shadows and destructible or modular feel.",
      dimensions: ["3D", "2.5D"]
    },
    {
      id: "stylized-3d",
      name: "Stylized Painterly 3D",
      era: "Modern Indie/AA",
      badge: "Expressive 3D",
      image: "assets/graphics/stylized-3d.jpg",
      summary: "Hand-painted PBR textures, chunky heroic silhouettes, rich warm/cool bounce light.",
      aiDirective: "Use stylized painterly 3D art: exaggerated readable silhouettes, hand-painted roughness/albedo textures, soft rim lighting, and lush color-graded environments.",
      dimensions: ["3D"]
    },
    {
      id: "realistic",
      name: "Photorealistic 3D",
      era: "Next-Gen PBR",
      badge: "Realistic",
      image: "assets/graphics/realistic.jpg",
      summary: "Physically based materials, cinematic volumetric lighting, realistic proportions & shaders.",
      aiDirective: "Use photorealistic 3D PBR rendering: physically accurate materials (albedo, normal, roughness, metallic), volumetric fog/lighting, realistic human/world proportions, and cinematic post-processing.",
      dimensions: ["3D", "VR / AR"]
    },
    {
      id: "text-ascii",
      name: "Text / ASCII / Terminal",
      era: "CRT / Monospace",
      badge: "Text & Glyphs",
      image: "assets/graphics/text-ascii.jpg",
      summary: "Monospace grid, ANSI/ASCII dungeon maps, phosphor terminal glow and clean typography.",
      aiDirective: "Use text/ASCII terminal presentation: strict monospace grid layout, high-contrast semantic glyph color-coding (e.g., @ hero, # wall, . floor), clean box-drawing HUD panels, and optional phosphor CRT glow.",
      dimensions: ["Text-Based", "2D"]
    },
    {
      id: "papercraft",
      name: "Papercraft / Clay Diorama",
      era: "Tactile Craft",
      badge: "Handmade",
      image: "assets/graphics/papercraft.jpg",
      summary: "Layered cardboard, cut paper, felt, or sculpted clay miniatures with studio lighting.",
      aiDirective: "Use a tactile papercraft/clay diorama style: layered cut-paper cutouts, visible cardboard/felt/clay micro-textures, soft tabletop studio lighting, and miniature tilt-shift camera framing.",
      dimensions: ["2.5D", "3D", "2D"]
    }
  ],

  graphicsTechCloud: [
    { label: "Ray Traced", weight: 4, tone: "amber" },
    { label: "Global Illumination", weight: 4, tone: "cyan" },
    { label: "PBR Shaders", weight: 4, tone: "indigo" },
    { label: "Dynamic Lighting", weight: 4, tone: "amber" },
    { label: "Path Tracing", weight: 3, tone: "rose" },
    { label: "Volumetric Fog", weight: 3, tone: "cyan" },
    { label: "Bloom & Glow", weight: 3, tone: "amber" },
    { label: "Cel / Toon Shading", weight: 3, tone: "emerald" },
    { label: "CRT Scanlines", weight: 3, tone: "rose" },
    { label: "Pixel-Perfect Scaling", weight: 3, tone: "cyan" },
    { label: "GPU Particles", weight: 3, tone: "indigo" },
    { label: "Parallax Scrolling", weight: 3, tone: "emerald" },
    { label: "Real-Time Shadows", weight: 3, tone: "amber" },
    { label: "Procedural Shaders", weight: 3, tone: "indigo" },
    { label: "HDR Tone Mapping", weight: 2, tone: "amber" },
    { label: "Screen-Space Reflections", weight: 2, tone: "cyan" },
    { label: "Ambient Occlusion (SSAO)", weight: 2, tone: "indigo" },
    { label: "Depth of Field", weight: 2, tone: "emerald" },
    { label: "Subsurface Scattering", weight: 2, tone: "rose" },
    { label: "Normal / Bump Mapping", weight: 2, tone: "cyan" },
    { label: "Dithering", weight: 2, tone: "amber" },
    { label: "Vertex Snapping (PS1)", weight: 2, tone: "rose" },
    { label: "Ray Marching / SDF", weight: 2, tone: "indigo" },
    { label: "Baked Lightmaps", weight: 2, tone: "emerald" },
    { label: "Cloth & Fluid Physics", weight: 2, tone: "cyan" },
    { label: "Tilt-Shift Miniature", weight: 2, tone: "amber" },
    { label: "Anti-Aliasing (TAA / DLSS)", weight: 2, tone: "indigo" },
    { label: "Chromatic Aberration", weight: 1, tone: "rose" },
    { label: "Film Grain & Vignette", weight: 1, tone: "amber" },
    { label: "Color Grading / LUTs", weight: 1, tone: "emerald" },
    { label: "ASCII / Phosphor Shader", weight: 1, tone: "cyan" },
    { label: "Outline / Sobel Edge", weight: 1, tone: "indigo" }
  ],

  moodStyles: [
    "Cozy & Whimsical",
    "Cyberpunk Neon",
    "Dark Fantasy",
    "Sci-Fi Retrofuturism",
    "Noir / High-Contrast",
    "Synthwave / Vaporwave",
    "Comic Book / Pop Art",
    "Atmospheric Horror",
    "Post-Apocalyptic",
    "Steampunk / Clockwork",
    "Mythic Folklore",
    "Minimalist Zen",
    "Vibrant Arcade",
    "Solarpunk / Lush Nature",
    "Weird / Surreal"
  ],

  colorPalettes: [
    {
      id: "cyber-neon",
      name: "Cyberpunk Neon",
      vibe: "Electric night city",
      colors: {
        primary: "#00F5D4",
        secondary: "#FF2A85",
        accent: "#FEE440",
        background: "#0B0D17",
        text: "#EAF4FF"
      }
    },
    {
      id: "cozy-autumn",
      name: "Cozy Hearth",
      vibe: "Warm & inviting",
      colors: {
        primary: "#E07A5F",
        secondary: "#81B29A",
        accent: "#F2CC8F",
        background: "#2B2420",
        text: "#FBF5EE"
      }
    },
    {
      id: "gameboy-dmg",
      name: "Game Boy DMG",
      vibe: "Classic 4-shade green",
      colors: {
        primary: "#8BAC0F",
        secondary: "#306230",
        accent: "#9BBC0F",
        background: "#0F380F",
        text: "#CADC9F"
      }
    },
    {
      id: "dark-gothic",
      name: "Obsidian & Ember",
      vibe: "Dark fantasy",
      colors: {
        primary: "#C84B31",
        secondary: "#5C5470",
        accent: "#ECDBBA",
        background: "#16161A",
        text: "#F0ECE3"
      }
    },
    {
      id: "pico-bright",
      name: "Arcade PICO",
      vibe: "Punchy retro indie",
      colors: {
        primary: "#29ADFF",
        secondary: "#FF004D",
        accent: "#FFEC27",
        background: "#1D2B53",
        text: "#FFF1E8"
      }
    },
    {
      id: "solarpunk",
      name: "Solarpunk Canopy",
      vibe: "Sunlit botanical",
      colors: {
        primary: "#2EC4B6",
        secondary: "#FF9F1C",
        accent: "#CBE896",
        background: "#112A26",
        text: "#F4F9F4"
      }
    },
    {
      id: "pastel-dream",
      name: "Pastel Cloud",
      vibe: "Soft whimsical",
      colors: {
        primary: "#A8DADC",
        secondary: "#FFB5A7",
        accent: "#FCD5CE",
        background: "#232136",
        text: "#FAF0CA"
      }
    },
    {
      id: "phosphor-term",
      name: "Phosphor Terminal",
      vibe: "Amber & green CRT",
      colors: {
        primary: "#39FF14",
        secondary: "#FFB000",
        accent: "#00D4FF",
        background: "#081008",
        text: "#C8FFC8"
      }
    }
  ],

  inputTypes: [
    {
      id: "keyboard-mouse",
      name: "Keyboard & Mouse",
      icon: "🖱️",
      desc: "WASD/Arrows + cursor aim, click interactions, hotkeys",
      defaultBindings: [
        { action: "Move", primary: "WASD / Arrow Keys", alt: "Left Stick" },
        { action: "Aim / Look", primary: "Mouse Cursor", alt: "Right Stick" },
        { action: "Primary Action", primary: "Left Click", alt: "Space" },
        { action: "Secondary / Interact", primary: "Right Click / E", alt: "Shift" },
        { action: "Pause / Menu", primary: "Esc", alt: "Tab" }
      ]
    },
    {
      id: "keyboard-only",
      name: "Keyboard Only",
      icon: "⌨️",
      desc: "Arrow keys/WASD + Z/X/Space — classic arcade & platformer feel",
      defaultBindings: [
        { action: "Move", primary: "Arrow Keys / WASD", alt: "HJKL" },
        { action: "Jump / Confirm", primary: "Space / Z", alt: "Enter" },
        { action: "Action / Attack", primary: "X / J", alt: "Ctrl" },
        { action: "Dash / Special", primary: "Shift / C", alt: "K" }
      ]
    },
    {
      id: "controller",
      name: "Gamepad / Controller",
      icon: "🎮",
      desc: "Dual-stick, D-pad, face buttons, triggers, rumble feedback",
      defaultBindings: [
        { action: "Move", primary: "Left Stick / D-Pad", alt: "WASD" },
        { action: "Camera / Aim", primary: "Right Stick", alt: "Mouse" },
        { action: "Jump / Confirm", primary: "A / Cross", alt: "Space" },
        { action: "Primary Action", primary: "RT / X / Square", alt: "Left Click" },
        { action: "Dodge / Dash", primary: "B / Circle", alt: "Shift" }
      ]
    },
    {
      id: "touch",
      name: "Touch / Mobile",
      icon: "📱",
      desc: "Tap, drag, swipe gestures, pinch zoom, or virtual thumbstick",
      defaultBindings: [
        { action: "Move / Steer", primary: "Drag / Virtual Thumbstick", alt: "Tilt" },
        { action: "Primary Action", primary: "Tap Target", alt: "Action Button" },
        { action: "Dash / Evade", primary: "Quick Swipe", alt: "Double Tap" }
      ]
    },
    {
      id: "mouse-only",
      name: "Mouse Only / Point & Click",
      icon: "👆",
      desc: "One-handed accessible play — cards, puzzles, strategy, adventure",
      defaultBindings: [
        { action: "Select / Act", primary: "Left Click", alt: "Tap" },
        { action: "Inspect / Cancel", primary: "Right Click", alt: "Esc" },
        { action: "Drag / Arrange", primary: "Click & Drag", alt: "Scroll Wheel" }
      ]
    },
    {
      id: "text-parser",
      name: "Text Command / Choice",
      icon: "💬",
      desc: "Typed verb-noun commands or numbered dialogue/action choices",
      defaultBindings: [
        { action: "Submit Command", primary: "Type + Enter", alt: "Number Keys 1-9" },
        { action: "Command History", primary: "Up / Down Arrows", alt: "Tab Autocomplete" },
        { action: "Help / Inventory", primary: "Type 'help' / 'inv'", alt: "H / I" }
      ]
    },
    {
      id: "vr-motion",
      name: "Motion / VR Controllers",
      icon: "🕹️",
      desc: "6-DoF tracked hands, grab triggers, physical gestures",
      defaultBindings: [
        { action: "Grab / Hold", primary: "Grip Trigger", alt: "Index Trigger" },
        { action: "Teleport / Locomotion", primary: "Thumbstick", alt: "Point + Release" }
      ]
    },
    {
      id: "voice",
      name: "Voice / Microphone",
      icon: "🎙️",
      desc: "Spoken spells, stealth noise detection, or voice commands",
      defaultBindings: [
        { action: "Speak Command", primary: "Push-to-Talk / Open Mic", alt: "Fallback Hotkey" }
      ]
    }
  ],

  mechanicsList: [
    "Procedural Generation",
    "Meta-Progression / Unlocks",
    "Crafting & Upgrading",
    "Dash & Stamina Management",
    "Turn-Based Tactics",
    "Real-Time Combat & Parrying",
    "Deckbuilding / Synergies",
    "Stealth & Sound/Vision Cones",
    "Physics-Based Puzzles",
    "Base / Town Building",
    "Resource & Time Management",
    "Branching Dialogue & Choices",
    "Day / Night Cycle",
    "Companion / Squad AI",
    "Time Rewind / Loop",
    "Boss Encounters",
    "Collectibles & Lore Codex",
    "Risk-vs-Reward Scoring"
  ],

  audioStyles: [
    "8-Bit Chiptune",
    "16-Bit FM Synth",
    "Synthwave / Retrowave",
    "Lo-Fi Chill / Cozy Acoustic",
    "Orchestral / Fantasy",
    "Ambient / Eerie Horror",
    "Punchy Arcade SFX",
    "Dynamic Adaptive Soundtrack",
    "Minimal / Typing & UI Clicks"
  ],

  playerModes: [
    "Single-Player",
    "Local Co-op (Couch)",
    "Local PvP / Versus",
    "Online Co-op",
    "Online Multiplayer",
    "Asynchronous / Leaderboards",
    "Pass-and-Play"
  ],

  engines: [
    "Any / Let AI Recommend",
    "HTML5 Canvas + Vanilla JS (Single-file Web)",
    "Three.js / WebGL (Browser 3D)",
    "Phaser 3 (Browser 2D)",
    "Godot 4 (GDScript)",
    "Unity (C#)",
    "Unreal Engine 5",
    "Pygame (Python)",
    "LÖVE / Love2D (Lua)",
    "Terminal / CLI (Python or Node.js)"
  ],

  scopes: [
    {
      id: "prototype",
      name: "Micro Prototype / Game Jam MVP",
      desc: "Playable core loop in 1–2 screens; minimal assets, fast to build & test"
    },
    {
      id: "vertical-slice",
      name: "Playable Vertical Slice",
      desc: "Polished core loop, progression, audio/UI, 3–5 levels or endless run mode"
    },
    {
      id: "full-spec",
      name: "Full Indie Production GDD",
      desc: "Comprehensive architecture, content roadmap, narrative arcs, and balancing"
    }
  ],

  promptDeliverables: [
    { id: "architecture", label: "System architecture & state machine" },
    { id: "files", label: "Project folder & file structure" },
    { id: "data-models", label: "Core data models / entity schemas" },
    { id: "assets", label: "Placeholder art, sprite & SFX checklist" },
    { id: "milestones", label: "Step-by-step build milestones" },
    { id: "balance", label: "Starter balancing numbers & difficulty curve" }
  ],

  promptBanks: {
    titlePrefix: [
      "Chrono", "Neon", "Moss", "Starlight", "Iron", "Cinder", "Clockwork",
      "Hollow", "Velvet", "Echo", "Sunken", "Pixel", "Astral", "Rust",
      "Lantern", "Bramble", "Quantum", "Gilded", "Drift", "Shattered"
    ],
    titleSuffix: [
      "Courier", "Keeper", "Drifter", "Forge", "Protocol", "Orchard", "Odyssey",
      "Citadel", "Signal", "Alchemist", "Vanguard", "Tide", "Labyrinth", "Circuit",
      "Harbor", "Nomad", "Chronicle", "Spire", "Relic", "Cartographer"
    ],
    settings: [
      "a flooded clockwork metropolis suspended above the clouds",
      "a cozy moss-covered archipelago of floating islands",
      "an abandoned orbital relay station drifting near a dying star",
      "a neon-drenched midnight transit network run by rogue AIs",
      "a subterranean fungal kingdom lit by bioluminescent lanterns",
      "a shifting library-dungeon where every book opens a pocket world",
      "a sun-baked desert canyon dotted with ancient mech graveyards",
      "a miniature tabletop kingdom built inside a forgotten attic"
    ],
    protagonists: [
      "a scrappy apprentice cartographer with a talking compass",
      "a retired delivery automaton running on its last solar cell",
      "a nocturnal herbalist brewing volatile potions on the fly",
      "a stowaway signal-hacker armed only with a frequency tuner",
      "a tiny paper-folded knight trying to tape their world back together",
      "an exiled lighthouse keeper piloting a rickety brass airship",
      "a clever stray fox carrying an enchanted brass lantern"
    ],
    goals: [
      "reconnect shattered beacon towers before the endless eclipse arrives",
      "deliver fragile high-stakes parcels across shifting hazard zones",
      "restore a forgotten village by foraging relics and crafting gadgets",
      "decode mysterious distress transmissions and escape the anomaly",
      "outsmart rival guilds and chart every hidden sector of the frontier",
      "reignite five dormant shrines by combining elemental abilities"
    ],
    obstacles: [
      "relentless weather anomalies and territorial clockwork guardians",
      "corporate security drones, collapsing shortcuts, and a ticking battery",
      "corrupted shadow creatures that adapt to your favorite tactics",
      "unpredictable physics hazards and dwindling oxygen/light reserves",
      "rival scavengers and ancient traps that rearrange every night"
    ],
    hooks: [
      "every item you carry physically changes your movement weight and abilities",
      "you can rewind the last 5 seconds of any room—leaving a ghostly clone behind",
      "your color palette literally shifts the rules of gravity and enemy behavior",
      "failed runs leave permanent landmarks and supply caches for your next character",
      "sound waves act as both your radar and your primary weapon",
      "you build your own map tiles mid-run from a customizable deck of rooms"
    ],
    loopObserve: [
      "Spawn in a procedurally arranged zone and scan exits, hazards, and nearby objectives",
      "Receive a new contract/mission brief at base and pick your loadout",
      "Survey the room layout, enemy patrol rhythms, and environmental clues"
    ],
    loopAction: [
      "Traverse obstacles using tight movement, chain abilities, and interact with world tools",
      "Gather raw materials, trigger combos, and make split-second routing decisions",
      "Play tactical cards/commands to outposition threats and unlock shortcuts"
    ],
    loopChallenge: [
      "Escalating hazards, patrolling enemies, and a rising tension meter force tough risk-vs-reward choices",
      "Limited stamina/resources and adaptive enemies punish reckless play",
      "Environmental shifts shrink safe zones while guarding high-value loot"
    ],
    loopReward: [
      "Earn currency, rare blueprints, juicy visual/audio feedback, and story fragments",
      "Unlock new synergies, restore a piece of the world, and score streak multipliers",
      "Bank salvaged artifacts safely to expand your toolkit and visual hub"
    ],
    loopProgression: [
      "Return to hub (or advance to the next biome) to craft permanent upgrades and tackle harder sectors",
      "Level up abilities, unlock alternate playstyles, and reveal deeper world mysteries",
      "Draft a new passive perk and push further into escalating boss encounters"
    ],
    winConditions: [
      "Activate all 5 core beacons and defeat the final guardian to restore the realm",
      "Reach Sector 10 and extract with the Master Relic before the countdown expires",
      "Complete the town restoration and unlock the secret final expedition"
    ],
    loseConditions: [
      "Health or energy drops to zero — ending the run and returning you to the hub with partial salvage",
      "Timer runs out or the main objective is destroyed, triggering a fast instant-restart",
      "Crew morale or oxygen hits zero, forcing an emergency retreat to the last checkpoint"
    ]
  },

  presets: {
    "neon-courier": {
      name: "Neon Courier 2099",
      dimension: "2D",
      perspective: "Side-Scroller",
      genre: "Roguelike / Roguelite",
      genres: ["Roguelike / Roguelite", "Platformer"],
      setting: "a rain-slicked vertical megacity of stacked rooftop monorails and neon alleys",
      protagonist: "a cybernetic skate-courier with a magnetic grappling line",
      coreGoal: "deliver unstable quantum packages across 6 districts before their charge decays",
      mainObstacle: "corporate interceptor drones, shifting laser gates, and slick weather hazards",
      uniqueHook: "packages have wild side-effects while carried (low-gravity, time-slow, or magnetizing coins)",
      graphicsStyle: "16bit",
      graphicsTechs: ["Parallax Scrolling", "Pixel-Perfect Scaling", "Bloom & Glow", "CRT Scanlines"],
      graphicsCustom: "",
      moodStyles: ["Cyberpunk Neon", "Vibrant Arcade"],
      paletteId: "cyber-neon",
      palette: {
        primary: "#00F5D4",
        secondary: "#FF2A85",
        accent: "#FEE440",
        background: "#0B0D17",
        text: "#EAF4FF"
      },
      loopObserve: "Pick a high-risk delivery contract at the rooftop kiosk and preview its package quirk",
      loopAction: "Wall-kick, grapple, and rail-grind across neon rooftops to chain speed boosts",
      loopChallenge: "Interceptor drones lock on while the package stability meter drains on every bump",
      loopReward: "Drop off intact for big credits, style-rank bonuses, and street-rep unlocks",
      loopProgression: "Upgrade skates, grapple mods, and unlock deeper megacity districts and boss chases",
      winCondition: "Complete the Midnight Apex Run across all 6 districts without losing the core payload",
      loseCondition: "Package integrity or courier shield hits 0%, resetting the run while keeping earned blueprints",
      mechanics: ["Procedural Generation", "Dash & Stamina Management", "Meta-Progression / Unlocks", "Risk-vs-Reward Scoring"],
      inputTypes: ["keyboard-only", "controller"],
      audioStyle: "Synthwave / Retrowave",
      audioNotes: "Driving 128 BPM synthwave that layers extra percussion as your speed combo rises; crisp arcade chime on delivery.",
      playerMode: "Single-Player",
      engine: "HTML5 Canvas + Vanilla JS (Single-file Web)",
      scope: "vertical-slice"
    },
    "moss-ember": {
      name: "Moss & Ember",
      dimension: "3D",
      perspective: "Isometric",
      genre: "Cozy Sim / Management",
      genres: ["Cozy Sim / Management", "Sandbox / Builder"],
      setting: "a sunlit floating archipelago of terraced voxel gardens and ancient windmills",
      protagonist: "a cheerful lantern-spirit apprentice restoring dormant hearth shrines",
      coreGoal: "forage botanical curiosities, brew warm lantern-flames, and rebuild cozy island cottages",
      mainObstacle: "creeping twilight mist that puts gardens to sleep if lanterns burn out",
      uniqueHook: "every flower species alters the color and warmth radius of your voxel light sources",
      graphicsStyle: "voxel",
      graphicsTechs: ["Global Illumination", "Dynamic Lighting", "Ambient Occlusion (SSAO)", "Tilt-Shift Miniature"],
      graphicsCustom: "",
      moodStyles: ["Cozy & Whimsical", "Solarpunk / Lush Nature"],
      paletteId: "cozy-autumn",
      palette: {
        primary: "#E07A5F",
        secondary: "#81B29A",
        accent: "#F2CC8F",
        background: "#2B2420",
        text: "#FBF5EE"
      },
      loopObserve: "Wake up at dawn, check which islands are shrouded in mist, and inspect garden blooms",
      loopAction: "Harvest glowing flora, brew color-coded ember oils, and place voxel lanterns & bridges",
      loopChallenge: "Evening mist rolls in faster on distant islands, requiring smart lantern networks",
      loopReward: "Villagers return with cozy recipes, decorative voxel blueprints, and new seeds",
      loopProgression: "Link all archipelago islands together and awaken the Great Conservatory Spire",
      winCondition: "Relight all 4 Great Hearths and host the Midsummer Lantern Festival",
      loseCondition: "Cozy low-stress design — if mist overtakes you, you gently drift back to home hearth at dawn",
      mechanics: ["Crafting & Upgrading", "Base / Town Building", "Day / Night Cycle", "Collectibles & Lore Codex"],
      inputTypes: ["keyboard-mouse", "controller"],
      audioStyle: "Lo-Fi Chill / Cozy Acoustic",
      audioNotes: "Warm kalimba, acoustic guitar plucks, soft wind chimes, and gentle crackling hearth fire.",
      playerMode: "Single-Player",
      engine: "Three.js / WebGL (Browser 3D)",
      scope: "vertical-slice"
    },
    "signal-deep": {
      name: "Signal in the Deep",
      dimension: "Text-Based",
      perspective: "Text Stream / Terminal",
      genre: "Mystery / Detective",
      genres: ["Mystery / Detective", "Interactive Fiction"],
      setting: "a derelict deep-sea listening outpost 4,000 meters beneath an alien ocean",
      protagonist: "the lone acoustic analyst waking from emergency cryo-stasis",
      coreGoal: "decode sonar anomalies, route backup power between bulkheads, and uncover what happened to the crew",
      mainObstacle: "failing hull pressure, corrupted station logs, and something mimicking human voices on the radio",
      uniqueHook: "an ASCII sonar waterfall map reacts live to every command you type and every bulkhead you open",
      graphicsStyle: "text-ascii",
      graphicsTechs: ["ASCII / Phosphor Shader", "CRT Scanlines", "Bloom & Glow"],
      graphicsCustom: "",
      moodStyles: ["Atmospheric Horror", "Sci-Fi Retrofuturism"],
      paletteId: "phosphor-term",
      palette: {
        primary: "#39FF14",
        secondary: "#FFB000",
        accent: "#00D4FF",
        background: "#081008",
        text: "#C8FFC8"
      },
      loopObserve: "Read incoming terminal logs and watch pulsing ASCII sonar pings around the station map",
      loopAction: "Type parser commands or pick quick-actions to route power, decrypt logs, and seal airlocks",
      loopChallenge: "Power is scarce — illuminating one deck leaves another dark while unknown contacts close in",
      loopReward: "Recover crew audio transcripts, override codes, and pieced-together conspiracy clues",
      loopProgression: "Unlock deeper abyssal decks and choose which escape protocol (or truth) to trigger",
      winCondition: "Decode the Primary Signal and launch the bathysphere — or establish first contact",
      loseCondition: "Station hull integrity or oxygen hits 0%, leaving your final log entry for the next playthrough",
      mechanics: ["Branching Dialogue & Choices", "Resource & Time Management", "Collectibles & Lore Codex"],
      inputTypes: ["text-parser", "keyboard-only"],
      audioStyle: "Ambient / Eerie Horror",
      audioNotes: "Subtle sonar pings, distant hull creaks, mechanical relay clicks, and muffled terminal beeps.",
      playerMode: "Single-Player",
      engine: "HTML5 Canvas + Vanilla JS (Single-file Web)",
      scope: "prototype"
    }
  }
};
