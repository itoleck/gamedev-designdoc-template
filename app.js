/**
 * GDD Forge — Interactive Application Engine
 * Handles fill-in-the-blank state, visual pickers, AI randomize (Google / OpenAI / Claude / Offline),
 * image references, and live Markdown AI-prompt generation.
 */

(function () {
  "use strict";

  const DATA = window.GDD_DATA;
  const STORAGE_DRAFT_KEY = "gdd_forge_draft_v1";
  const STORAGE_AI_KEY = "gdd_forge_ai_settings_v1";

  // Default Application State
  function createDefaultState() {
    return {
      name: "",
      dimension: "2D",
      perspective: "Top-Down",
      customPerspective: "",
      genres: ["Action-Adventure"],
      customGenre: "",
      setting: "",
      protagonist: "",
      coreGoal: "",
      mainObstacle: "",
      uniqueHook: "",
      graphicsStyle: "16bit",
      graphicsTechs: [],
      graphicsCustom: "",
      graphicsNotes: "",
      moodStyles: ["Vibrant Arcade"],
      customMood: "",
      paletteId: "cyber-neon",
      palette: {
        primary: "#00F5D4",
        secondary: "#FF2A85",
        accent: "#FEE440",
        background: "#0B0D17",
        text: "#EAF4FF"
      },
      loopObserve: "",
      loopAction: "",
      loopChallenge: "",
      loopReward: "",
      loopProgression: "",
      winCondition: "",
      loseCondition: "",
      mechanics: ["Procedural Generation", "Risk-vs-Reward Scoring"],
      customMechanics: "",
      inputTypes: ["keyboard-mouse"],
      customInputType: "",
      bindings: [
        { action: "Move", primary: "WASD / Arrow Keys", alt: "Left Stick" },
        { action: "Aim / Look", primary: "Mouse Cursor", alt: "Right Stick" },
        { action: "Primary Action", primary: "Left Click", alt: "Space / RT" },
        { action: "Secondary / Interact", primary: "Right Click / E", alt: "X / Square" },
        { action: "Pause / Menu", primary: "Esc", alt: "Start" }
      ],
      playerMode: "Single-Player",
      engine: "HTML5 Canvas + Vanilla JS (Single-file Web)",
      audioStyle: "16-Bit FM Synth",
      audioNotes: "",
      scope: "vertical-slice",
      deliverables: ["architecture", "files", "data-models", "milestones"],
      extraNotes: "",
      references: [],
      wrapAsPrompt: true
    };
  }

  let state = createDefaultState();
  let graphicsFilter = "all";
  let activeLightboxStyleId = null;

  // AI Configuration State (stored separately in localStorage)
  let aiConfig = {
    provider: "offline",
    keys: { google: "", openai: "", claude: "" },
    models: {
      google: DATA.aiProviders.google.defaultModel,
      openai: DATA.aiProviders.openai.defaultModel,
      claude: DATA.aiProviders.claude.defaultModel
    }
  };

  let modalSelectedProvider = "offline";

  // DOM Shortcuts
  const $ = (id) => document.getElementById(id);

  // =========================================================================
  // Initialization
  // =========================================================================
  function init() {
    loadAiConfig();
    loadDraft();
    buildStaticOptions();
    bindEvents();
    renderAll();
    setupScrollSpy();
  }

  function loadAiConfig() {
    try {
      const saved = localStorage.getItem(STORAGE_AI_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        aiConfig = {
          provider: parsed.provider || "offline",
          keys: { ...aiConfig.keys, ...(parsed.keys || {}) },
          models: { ...aiConfig.models, ...(parsed.models || {}) }
        };
      }
    } catch (_) {
      // Ignore storage errors
    }
  }

  function saveAiConfig() {
    try {
      localStorage.setItem(STORAGE_AI_KEY, JSON.stringify(aiConfig));
    } catch (_) {
      // Ignore storage errors
    }
  }

  function normalizeState(raw) {
    const merged = { ...createDefaultState(), ...(raw || {}) };
    if (!Array.isArray(merged.genres)) {
      merged.genres = typeof raw?.genre === "string" && raw.genre.trim()
        ? [raw.genre.trim()]
        : ["Action-Adventure"];
    }
    delete merged.genre;
    if (!Array.isArray(merged.references)) merged.references = [];
    if (!Array.isArray(merged.graphicsTechs)) merged.graphicsTechs = [];
    if (!Array.isArray(merged.bindings)) merged.bindings = createDefaultState().bindings;
    return merged;
  }

  function loadDraft() {
    try {
      const saved = localStorage.getItem(STORAGE_DRAFT_KEY);
      if (saved) {
        state = normalizeState(JSON.parse(saved));
      }
    } catch (_) {
      // Ignore corrupted drafts
    }
  }

  function saveDraft() {
    try {
      // Keep local draft compact; omit large inline base64 previews if storage is tight
      localStorage.setItem(STORAGE_DRAFT_KEY, JSON.stringify(state));
    } catch (_) {
      try {
        const compact = {
          ...state,
          references: state.references.map((r) =>
            r.source === "file" ? { ...r, dataUrl: "" } : r
          )
        };
        localStorage.setItem(STORAGE_DRAFT_KEY, JSON.stringify(compact));
      } catch (__) {
        // Ignore if storage unavailable
      }
    }
  }

  // =========================================================================
  // Build Dynamic Option Controls
  // =========================================================================
  function buildStaticOptions() {
    // Fill-in-the-blank Dimension & Multi-Select Genre checklist
    $("mlDimension").innerHTML = DATA.dimensions
      .map((d) => `<option value="${escapeAttr(d.id)}">${escapeHtml(d.name)}</option>`)
      .join("");

    $("mlGenreList").innerHTML = DATA.genres
      .map(
        (g) => `
      <label class="ml-popover-item" data-genre-item="${escapeAttr(g)}">
        <input type="checkbox" value="${escapeAttr(g)}" />
        <span>${escapeHtml(g)}</span>
      </label>`
      )
      .join("");

    // Player Mode & Engine selects
    $("playerModeSelect").innerHTML = DATA.playerModes
      .map((m) => `<option value="${escapeAttr(m)}">${escapeHtml(m)}</option>`)
      .join("");

    $("engineSelect").innerHTML = DATA.engines
      .map((e) => `<option value="${escapeAttr(e)}">${escapeHtml(e)}</option>`)
      .join("");

    // Dimension cards
    $("dimensionGrid").innerHTML = DATA.dimensions
      .map(
        (d) => `
      <button type="button" class="choice-card" data-dimension="${escapeAttr(d.id)}" role="radio" aria-checked="false">
        <span class="choice-icon">${d.icon}</span>
        <span>
          <span class="choice-title">${escapeHtml(d.name)}</span>
          <span class="choice-desc">${escapeHtml(d.desc)}</span>
        </span>
      </button>`
      )
      .join("");

    // Perspective chips
    $("perspectiveChips").innerHTML = DATA.perspectives
      .map((p) => `<button type="button" class="chip" data-perspective="${escapeAttr(p)}">${escapeHtml(p)}</button>`)
      .join("");

    // Graphics Technology Word Cloud
    $("graphicsTechCloud").innerHTML = DATA.graphicsTechCloud
      .map(
        (t) =>
          `<button type="button" class="cloud-word w-${t.weight} tone-${escapeAttr(t.tone)}" data-gfx-tech="${escapeAttr(t.label)}" aria-pressed="false">${escapeHtml(t.label)}</button>`
      )
      .join("");

    // Mood chips
    $("moodChips").innerHTML = DATA.moodStyles
      .map((m) => `<button type="button" class="chip" data-mood="${escapeAttr(m)}">${escapeHtml(m)}</button>`)
      .join("");

    // Curated Palette Presets
    $("palettePresetsGrid").innerHTML = DATA.colorPalettes
      .map((pal) => {
        const swatches = Object.values(pal.colors)
          .map((hex) => `<span style="background:${hex}"></span>`)
          .join("");
        return `
        <button type="button" class="palette-preset-card" data-palette-id="${escapeAttr(pal.id)}">
          <div class="palette-stripes">${swatches}</div>
          <span class="palette-preset-name">${escapeHtml(pal.name)}</span>
          <span class="palette-preset-vibe">${escapeHtml(pal.vibe)}</span>
        </button>`;
      })
      .join("");

    // Mechanics chips
    $("mechanicsChips").innerHTML = DATA.mechanicsList
      .map((m) => `<button type="button" class="chip" data-mechanic="${escapeAttr(m)}">${escapeHtml(m)}</button>`)
      .join("");

    // Input Types cards
    $("inputTypesGrid").innerHTML = DATA.inputTypes
      .map(
        (inp) => `
      <button type="button" class="choice-card" data-input-type="${escapeAttr(inp.id)}">
        <span class="choice-icon">${inp.icon}</span>
        <span>
          <span class="choice-title">${escapeHtml(inp.name)}</span>
          <span class="choice-desc">${escapeHtml(inp.desc)}</span>
        </span>
      </button>`
      )
      .join("");

    // Audio chips
    $("audioChips").innerHTML = DATA.audioStyles
      .map((a) => `<button type="button" class="chip" data-audio="${escapeAttr(a)}">${escapeHtml(a)}</button>`)
      .join("");

    // Scope cards
    $("scopeGrid").innerHTML = DATA.scopes
      .map(
        (s) => `
      <button type="button" class="choice-card" data-scope="${escapeAttr(s.id)}">
        <span>
          <span class="choice-title">${escapeHtml(s.name)}</span>
          <span class="choice-desc">${escapeHtml(s.desc)}</span>
        </span>
      </button>`
      )
      .join("");

    // Deliverables checkboxes
    $("deliverablesGrid").innerHTML = DATA.promptDeliverables
      .map(
        (d) => `
      <label class="check-item">
        <input type="checkbox" data-deliverable="${escapeAttr(d.id)}" />
        <span>${escapeHtml(d.label)}</span>
      </label>`
      )
      .join("");
  }

  // =========================================================================
  // Event Binding
  // =========================================================================
  function bindEvents() {
    // Simple text inputs mapped to state keys
    const directInputs = [
      ["gameName", "name"],
      ["setting", "setting"],
      ["protagonist", "protagonist"],
      ["coreGoal", "coreGoal"],
      ["mainObstacle", "mainObstacle"],
      ["uniqueHook", "uniqueHook"],
      ["customGenre", "customGenre"],
      ["customPerspective", "customPerspective"],
      ["graphicsCustom", "graphicsCustom"],
      ["graphicsNotes", "graphicsNotes"],
      ["customMood", "customMood"],
      ["loopObserve", "loopObserve"],
      ["loopAction", "loopAction"],
      ["loopChallenge", "loopChallenge"],
      ["loopReward", "loopReward"],
      ["loopProgression", "loopProgression"],
      ["winCondition", "winCondition"],
      ["loseCondition", "loseCondition"],
      ["customMechanics", "customMechanics"],
      ["customInputType", "customInputType"],
      ["audioNotes", "audioNotes"],
      ["extraNotes", "extraNotes"]
    ];

    directInputs.forEach(([elId, key]) => {
      const el = $(elId);
      if (!el) return;
      el.addEventListener("input", () => {
        state[key] = el.value;
        if (key === "name") {
          updateTitleEchoes();
        }
        onStateChanged();
      });
    });

    // Selects
    $("mlDimension").addEventListener("change", (e) => {
      state.dimension = e.target.value;
      renderSelections();
      onStateChanged();
    });

    // Multi-Select Genre Popover
    $("mlGenreBtn").addEventListener("click", (e) => {
      e.stopPropagation();
      const pop = $("mlGenrePopover");
      const opening = pop.hidden;
      pop.hidden = !opening;
      $("mlGenreBtn").setAttribute("aria-expanded", String(opening));
    });

    $("mlGenrePopover").addEventListener("click", (e) => {
      e.stopPropagation();
    });

    $("mlGenreList").addEventListener("change", (e) => {
      const box = e.target.closest('input[type="checkbox"]');
      if (!box) return;
      const val = box.value;
      if (box.checked) {
        if (!state.genres.includes(val)) state.genres.push(val);
      } else {
        state.genres = state.genres.filter((g) => g !== val);
      }
      renderGenreDropdown();
      onStateChanged();
    });

    $("mlGenreClearBtn").addEventListener("click", () => {
      state.genres = [];
      renderGenreDropdown();
      onStateChanged();
    });

    $("mlGenreDoneBtn").addEventListener("click", () => closeGenrePopover());

    document.addEventListener("click", (e) => {
      if (!$("mlGenrePopover").hidden && !$("genreDropdownWrap").contains(e.target)) {
        closeGenrePopover();
      }
    });

    $("playerModeSelect").addEventListener("change", (e) => {
      state.playerMode = e.target.value;
      onStateChanged();
    });

    $("engineSelect").addEventListener("change", (e) => {
      state.engine = e.target.value;
      onStateChanged();
    });

    // Quick AI Provider switch
    $("quickProviderSelect").addEventListener("change", (e) => {
      const next = e.target.value;
      if (next !== "offline" && !aiConfig.keys[next]) {
        modalSelectedProvider = next;
        openAiModal();
        showToast(`Add your ${DATA.aiProviders[next].name} API key to enable live AI generation.`, "info");
      } else {
        aiConfig.provider = next;
        saveAiConfig();
        updateAiStatusUI();
        showToast(`Switched helper to ${DATA.aiProviders[next].name}.`, "success");
      }
    });

    // Dimension cards
    $("dimensionGrid").addEventListener("click", (e) => {
      const card = e.target.closest("[data-dimension]");
      if (!card) return;
      state.dimension = card.dataset.dimension;
      $("mlDimension").value = state.dimension;
      renderSelections();
      onStateChanged();
    });

    // Perspective chips
    $("perspectiveChips").addEventListener("click", (e) => {
      const chip = e.target.closest("[data-perspective]");
      if (!chip) return;
      state.perspective = chip.dataset.perspective;
      renderSelections();
      onStateChanged();
    });

    // Graphics filter bar
    $("graphicsFilterBar").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-filter]");
      if (!btn) return;
      graphicsFilter = btn.dataset.filter;
      $("graphicsFilterBar")
        .querySelectorAll(".filter-pill")
        .forEach((b) => b.classList.toggle("active", b === btn));
      renderGraphicsGallery();
    });

    // Graphics card select / zoom (mouse & keyboard)
    $("graphicsGrid").addEventListener("click", (e) => {
      const zoomBtn = e.target.closest("[data-zoom-style]");
      if (zoomBtn) {
        e.stopPropagation();
        openLightbox(zoomBtn.dataset.zoomStyle);
        return;
      }
      const card = e.target.closest("[data-graphics-id]");
      if (!card) return;
      state.graphicsStyle = card.dataset.graphicsId;
      renderGraphicsGallery();
      onStateChanged();
    });

    $("graphicsGrid").addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const card = e.target.closest("[data-graphics-id]");
      if (!card || e.target.closest("button")) return;
      e.preventDefault();
      state.graphicsStyle = card.dataset.graphicsId;
      renderGraphicsGallery();
      onStateChanged();
    });

    // Graphics Tech Word Cloud toggle & clear
    $("graphicsTechCloud").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-gfx-tech]");
      if (!btn) return;
      toggleArrayItem(state.graphicsTechs, btn.dataset.gfxTech);
      renderSelections();
      onStateChanged();
    });

    $("clearGraphicsTechBtn").addEventListener("click", () => {
      state.graphicsTechs = [];
      renderSelections();
      onStateChanged();
    });

    // Mood chips (multi-select)
    $("moodChips").addEventListener("click", (e) => {
      const chip = e.target.closest("[data-mood]");
      if (!chip) return;
      toggleArrayItem(state.moodStyles, chip.dataset.mood);
      renderSelections();
      onStateChanged();
    });

    // Curated Palette presets
    $("palettePresetsGrid").addEventListener("click", (e) => {
      const card = e.target.closest("[data-palette-id]");
      if (!card) return;
      const pal = DATA.colorPalettes.find((p) => p.id === card.dataset.paletteId);
      if (!pal) return;
      state.paletteId = pal.id;
      state.palette = { ...pal.colors };
      renderPaletteControls();
      onStateChanged();
    });

    // Custom Swatch color pickers & hex inputs
    const swatchKeys = [
      ["Primary", "primary"],
      ["Secondary", "secondary"],
      ["Accent", "accent"],
      ["Background", "background"],
      ["Text", "text"]
    ];
    swatchKeys.forEach(([suffix, key]) => {
      const picker = $(`color${suffix}`);
      const hexInput = $(`hex${suffix}`);
      picker.addEventListener("input", () => {
        const val = picker.value.toUpperCase();
        state.palette[key] = val;
        state.paletteId = "custom";
        hexInput.value = val;
        updatePaletteLivePreview();
        highlightActivePalettePreset();
        onStateChanged();
      });
      hexInput.addEventListener("input", () => {
        const clean = hexInput.value.trim();
        if (/^#[0-9A-Fa-f]{6}$/.test(clean)) {
          state.palette[key] = clean.toUpperCase();
          state.paletteId = "custom";
          picker.value = clean;
          updatePaletteLivePreview();
          highlightActivePalettePreset();
          onStateChanged();
        }
      });
    });

    // Mechanics chips (multi-select)
    $("mechanicsChips").addEventListener("click", (e) => {
      const chip = e.target.closest("[data-mechanic]");
      if (!chip) return;
      toggleArrayItem(state.mechanics, chip.dataset.mechanic);
      renderSelections();
      onStateChanged();
    });

    // Input types (multi-select)
    $("inputTypesGrid").addEventListener("click", (e) => {
      const card = e.target.closest("[data-input-type]");
      if (!card) return;
      toggleArrayItem(state.inputTypes, card.dataset.inputType);
      renderSelections();
      onStateChanged();
    });

    // Control Bindings table actions
    $("addBindingBtn").addEventListener("click", () => {
      state.bindings.push({ action: "", primary: "", alt: "" });
      renderBindingsTable();
      onStateChanged();
    });

    $("autoFillBindingsBtn").addEventListener("click", () => {
      autoFillBindingsFromInputs();
      renderBindingsTable();
      onStateChanged();
      showToast("Control mapping updated from selected input types.", "success");
    });

    $("bindingsTbody").addEventListener("input", (e) => {
      const input = e.target.closest("input[data-row]");
      if (!input) return;
      const idx = Number(input.dataset.row);
      const field = input.dataset.field;
      if (state.bindings[idx]) {
        state.bindings[idx][field] = input.value;
        onStateChanged();
      }
    });

    $("bindingsTbody").addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-del-row]");
      if (!btn) return;
      const idx = Number(btn.dataset.delRow);
      state.bindings.splice(idx, 1);
      renderBindingsTable();
      onStateChanged();
    });

    // Audio chips (single select)
    $("audioChips").addEventListener("click", (e) => {
      const chip = e.target.closest("[data-audio]");
      if (!chip) return;
      state.audioStyle = chip.dataset.audio;
      renderSelections();
      onStateChanged();
    });

    // Scope cards
    $("scopeGrid").addEventListener("click", (e) => {
      const card = e.target.closest("[data-scope]");
      if (!card) return;
      state.scope = card.dataset.scope;
      renderSelections();
      onStateChanged();
    });

    // Deliverables checkboxes
    $("deliverablesGrid").addEventListener("change", (e) => {
      const box = e.target.closest("input[data-deliverable]");
      if (!box) return;
      const id = box.dataset.deliverable;
      if (box.checked) {
        if (!state.deliverables.includes(id)) state.deliverables.push(id);
      } else {
        state.deliverables = state.deliverables.filter((x) => x !== id);
      }
      onStateChanged();
    });

    // Image References: Drag & Drop + File Picker
    const dropzone = $("refDropzone");
    const fileInput = $("refFileInput");
    dropzone.addEventListener("click", () => fileInput.click());
    dropzone.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        fileInput.click();
      }
    });
    dropzone.addEventListener("dragover", (e) => {
      e.preventDefault();
      dropzone.classList.add("dragover");
    });
    dropzone.addEventListener("dragleave", () => dropzone.classList.remove("dragover"));
    dropzone.addEventListener("drop", (e) => {
      e.preventDefault();
      dropzone.classList.remove("dragover");
      handleReferenceFiles(e.dataTransfer.files);
    });
    fileInput.addEventListener("change", () => {
      handleReferenceFiles(fileInput.files);
      fileInput.value = "";
    });

    // Add Reference URL
    $("addRefUrlBtn").addEventListener("click", addReferenceFromUrl);
    $("refUrlInput").addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        addReferenceFromUrl();
      }
    });

    // Reference Card edits / removal
    $("referencesGrid").addEventListener("input", (e) => {
      const el = e.target.closest("[data-ref-idx]");
      if (!el) return;
      const idx = Number(el.dataset.refIdx);
      const field = el.dataset.refField;
      if (state.references[idx]) {
        state.references[idx][field] = el.value;
        onStateChanged();
      }
    });
    $("referencesGrid").addEventListener("change", (e) => {
      const el = e.target.closest("select[data-ref-idx]");
      if (!el) return;
      const idx = Number(el.dataset.refIdx);
      if (state.references[idx]) {
        state.references[idx].category = el.value;
        onStateChanged();
      }
    });
    $("referencesGrid").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-remove-ref]");
      if (!btn) return;
      const idx = Number(btn.dataset.removeRef);
      state.references.splice(idx, 1);
      renderReferences();
      onStateChanged();
    });

    // Preset loader
    $("presetSelect").addEventListener("change", (e) => {
      const presetKey = e.target.value;
      if (!presetKey || !DATA.presets[presetKey]) return;
      const p = DATA.presets[presetKey];
      state = normalizeState({
        ...JSON.parse(JSON.stringify(p)),
        references: state.references,
        wrapAsPrompt: state.wrapAsPrompt
      });
      autoFillBindingsFromInputs();
      renderAll();
      saveDraft();
      e.target.value = "";
      showToast(`Loaded example "${p.name}"!`, "success");
    });

    // Randomize / AI Assist buttons
    $("randomizeNameBtn").addEventListener("click", () => handleRandomize("name", $("randomizeNameBtn")));
    $("randomizePitchBtn").addEventListener("click", () => handleRandomize("pitch", $("randomizePitchBtn")));
    $("randomizePaletteBtn").addEventListener("click", () => handleRandomize("palette", $("randomizePaletteBtn")));
    $("randomizeLoopBtn").addEventListener("click", () => handleRandomize("loop", $("randomizeLoopBtn")));
    $("randomizeAllBtn").addEventListener("click", () => handleRandomize("all", $("randomizeAllBtn")));

    // Preview Tabs & Wrap Toggle
    $("tabRawBtn").addEventListener("click", () => setPreviewTab("raw"));
    $("tabRenderedBtn").addEventListener("click", () => setPreviewTab("rendered"));
    $("wrapAsPromptToggle").addEventListener("change", (e) => {
      state.wrapAsPrompt = e.target.checked;
      onStateChanged();
    });

    // Mobile Preview Toggle
    $("mobilePreviewToggle").addEventListener("click", () => {
      const col = $("previewColumn");
      col.classList.toggle("open");
      $("mobilePreviewToggle").textContent = col.classList.contains("open") ? "✕ Close MD" : "📄 Preview MD";
    });

    // Copy / Download / Export / Import / Reset
    $("copyMarkdownBtn").addEventListener("click", copyMarkdown);
    $("downloadMdBtn").addEventListener("click", downloadMarkdown);
    $("exportJsonBtn").addEventListener("click", exportProjectJson);
    $("importJsonBtn").addEventListener("click", () => $("importJsonInput").click());
    $("importJsonInput").addEventListener("change", importProjectJson);
    $("resetBtn").addEventListener("click", () => {
      if (!confirm("Reset all fields to a blank template?")) return;
      state = createDefaultState();
      renderAll();
      saveDraft();
      showToast("Design document reset.", "info");
    });

    // AI Modal events
    $("openAiModalBtn").addEventListener("click", () => {
      modalSelectedProvider = aiConfig.provider;
      openAiModal();
    });
    $("closeAiModalBtn").addEventListener("click", closeAiModal);
    $("aiModalBackdrop").addEventListener("click", (e) => {
      if (e.target === $("aiModalBackdrop")) closeAiModal();
    });
    $("providerCards").addEventListener("click", (e) => {
      const card = e.target.closest("[data-provider]");
      if (!card) return;
      modalSelectedProvider = card.dataset.provider;
      renderAiModalFields();
    });
    $("toggleKeyVisibilityBtn").addEventListener("click", () => {
      const inp = $("aiApiKeyInput");
      const showing = inp.type === "text";
      inp.type = showing ? "password" : "text";
      $("toggleKeyVisibilityBtn").textContent = showing ? "Show" : "Hide";
    });
    $("saveAiSettingsBtn").addEventListener("click", () => {
      const prov = modalSelectedProvider;
      if (prov !== "offline") {
        const keyVal = $("aiApiKeyInput").value.trim();
        const modelVal = $("aiModelSelect").value;
        aiConfig.keys[prov] = keyVal;
        aiConfig.models[prov] = modelVal;
        if (!keyVal) {
          showToast(`Please enter an API key for ${DATA.aiProviders[prov].name}, or pick Built-in Offline.`, "error");
          return;
        }
      }
      aiConfig.provider = prov;
      saveAiConfig();
      updateAiStatusUI();
      closeAiModal();
      showToast(`AI helper set to ${DATA.aiProviders[prov].name}.`, "success");
    });
    $("clearApiKeysBtn").addEventListener("click", () => {
      aiConfig.keys = { google: "", openai: "", claude: "" };
      aiConfig.provider = "offline";
      modalSelectedProvider = "offline";
      saveAiConfig();
      renderAiModalFields();
      updateAiStatusUI();
      showToast("All saved API keys cleared from browser storage.", "info");
    });

    // Lightbox events
    $("closeLightboxBtn").addEventListener("click", closeLightbox);
    $("lightboxBackdrop").addEventListener("click", (e) => {
      if (e.target === $("lightboxBackdrop")) closeLightbox();
    });
    $("lightboxSelectBtn").addEventListener("click", () => {
      if (activeLightboxStyleId) {
        state.graphicsStyle = activeLightboxStyleId;
        renderGraphicsGallery();
        onStateChanged();
        closeLightbox();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeGenrePopover();
        closeAiModal();
        closeLightbox();
      }
    });
  }

  // =========================================================================
  // Rendering UI from State
  // =========================================================================
  function renderAll() {
    // Direct values
    $("gameName").value = state.name;
    $("mlDimension").value = state.dimension;
    renderGenreDropdown();
    $("setting").value = state.setting;
    $("protagonist").value = state.protagonist;
    $("coreGoal").value = state.coreGoal;
    $("mainObstacle").value = state.mainObstacle;
    $("uniqueHook").value = state.uniqueHook;
    $("customGenre").value = state.customGenre;
    $("customPerspective").value = state.customPerspective;
    $("graphicsCustom").value = state.graphicsCustom;
    $("graphicsNotes").value = state.graphicsNotes;
    $("customMood").value = state.customMood;
    $("loopObserve").value = state.loopObserve;
    $("loopAction").value = state.loopAction;
    $("loopChallenge").value = state.loopChallenge;
    $("loopReward").value = state.loopReward;
    $("loopProgression").value = state.loopProgression;
    $("winCondition").value = state.winCondition;
    $("loseCondition").value = state.loseCondition;
    $("customMechanics").value = state.customMechanics;
    $("customInputType").value = state.customInputType;
    $("playerModeSelect").value = state.playerMode;
    $("engineSelect").value = state.engine;
    $("audioNotes").value = state.audioNotes;
    $("extraNotes").value = state.extraNotes;
    $("wrapAsPromptToggle").checked = Boolean(state.wrapAsPrompt);

    updateTitleEchoes();
    renderSelections();
    renderGraphicsGallery();
    renderPaletteControls();
    renderBindingsTable();
    renderReferences();
    updateAiStatusUI();
    updateMarkdownOutput();
    updateCompletionBadge();
  }

  function closeGenrePopover() {
    $("mlGenrePopover").hidden = true;
    $("mlGenreBtn").setAttribute("aria-expanded", "false");
  }

  function formatGenresText() {
    return state.genres.length ? state.genres.join(" + ") : "Unspecified Genre";
  }

  function renderGenreDropdown() {
    const selected = state.genres;
    let label = "Select genre(s)...";
    if (selected.length === 1) {
      label = selected[0];
    } else if (selected.length === 2) {
      label = `${selected[0]} + ${selected[1]}`;
    } else if (selected.length > 2) {
      label = `${selected[0]} + ${selected[1]} (+${selected.length - 2} more)`;
    }
    $("mlGenreLabel").textContent = label;
    $("mlGenreBtn").title = selected.length ? selected.join(" + ") : "Select one or more game genres";
    $("mlGenreCount").textContent = `${selected.length} selected`;

    $("mlGenreList")
      .querySelectorAll("[data-genre-item]")
      .forEach((row) => {
        const g = row.dataset.genreItem;
        const checked = selected.includes(g);
        row.classList.toggle("selected", checked);
        const cb = row.querySelector('input[type="checkbox"]');
        if (cb) cb.checked = checked;
      });
  }

  function updateTitleEchoes() {
    const title = state.name.trim() || "Your Game";
    $("pitchTitleEcho").textContent = title;
    $("plpGameTitle").textContent = title.toUpperCase();
  }

  function renderSelections() {
    $("dimensionGrid")
      .querySelectorAll("[data-dimension]")
      .forEach((el) => {
        const active = el.dataset.dimension === state.dimension;
        el.classList.toggle("selected", active);
        el.setAttribute("aria-checked", String(active));
      });

    $("perspectiveChips")
      .querySelectorAll("[data-perspective]")
      .forEach((el) => el.classList.toggle("selected", el.dataset.perspective === state.perspective));

    $("graphicsTechCloud")
      .querySelectorAll("[data-gfx-tech]")
      .forEach((el) => {
        const active = state.graphicsTechs.includes(el.dataset.gfxTech);
        el.classList.toggle("selected", active);
        el.setAttribute("aria-pressed", String(active));
      });
    $("graphicsTechCount").textContent = `${state.graphicsTechs.length} selected`;

    $("moodChips")
      .querySelectorAll("[data-mood]")
      .forEach((el) => el.classList.toggle("selected", state.moodStyles.includes(el.dataset.mood)));

    $("mechanicsChips")
      .querySelectorAll("[data-mechanic]")
      .forEach((el) => el.classList.toggle("selected", state.mechanics.includes(el.dataset.mechanic)));

    $("inputTypesGrid")
      .querySelectorAll("[data-input-type]")
      .forEach((el) => el.classList.toggle("selected", state.inputTypes.includes(el.dataset.inputType)));

    $("audioChips")
      .querySelectorAll("[data-audio]")
      .forEach((el) => el.classList.toggle("selected", el.dataset.audio === state.audioStyle));

    $("scopeGrid")
      .querySelectorAll("[data-scope]")
      .forEach((el) => el.classList.toggle("selected", el.dataset.scope === state.scope));

    $("deliverablesGrid")
      .querySelectorAll("input[data-deliverable]")
      .forEach((el) => {
        el.checked = state.deliverables.includes(el.dataset.deliverable);
      });
  }

  function renderGraphicsGallery() {
    const filtered = DATA.graphicsStyles.filter((g) => {
      if (graphicsFilter === "all") return true;
      return g.dimensions.includes(graphicsFilter);
    });

    $("graphicsGrid").innerHTML = filtered
      .map((g) => {
        const isSelected = state.graphicsStyle === g.id;
        return `
        <article class="graphics-card ${isSelected ? "selected" : ""}" data-graphics-id="${escapeAttr(g.id)}" tabindex="0">
          <div class="graphics-thumb-wrap">
            <img src="${escapeAttr(g.image)}" alt="${escapeAttr(g.name)} graphics example" loading="lazy" />
            <span class="graphics-badge">${escapeHtml(g.badge)}</span>
            <button type="button" class="graphics-zoom-btn" data-zoom-style="${escapeAttr(g.id)}" title="Inspect full preview">🔍</button>
            <span class="graphics-check">✓ Selected</span>
          </div>
          <div class="graphics-info">
            <span class="graphics-name">${escapeHtml(g.name)}</span>
            <span class="graphics-summary">${escapeHtml(g.summary)}</span>
          </div>
        </article>`;
      })
      .join("");
  }

  function renderPaletteControls() {
    const map = [
      ["Primary", "primary"],
      ["Secondary", "secondary"],
      ["Accent", "accent"],
      ["Background", "background"],
      ["Text", "text"]
    ];
    map.forEach(([suffix, key]) => {
      const hex = (state.palette[key] || "#FFFFFF").toUpperCase();
      $(`color${suffix}`).value = hex;
      $(`hex${suffix}`).value = hex;
    });
    updatePaletteLivePreview();
    highlightActivePalettePreset();
  }

  function highlightActivePalettePreset() {
    $("palettePresetsGrid")
      .querySelectorAll("[data-palette-id]")
      .forEach((el) => el.classList.toggle("selected", el.dataset.paletteId === state.paletteId));
  }

  function updatePaletteLivePreview() {
    const p = state.palette;
    const box = $("paletteLivePreview");
    box.style.background = p.background;
    box.style.color = p.text;
    box.style.borderColor = p.primary;

    const badge = box.querySelector(".plp-badge");
    badge.style.background = p.secondary;
    badge.style.color = getContrastColor(p.secondary);

    const cta = box.querySelector(".plp-cta");
    cta.style.background = p.accent;
    cta.style.color = getContrastColor(p.accent);
  }

  function renderBindingsTable() {
    $("bindingsTbody").innerHTML = state.bindings
      .map(
        (b, i) => `
      <tr>
        <td><input type="text" data-row="${i}" data-field="action" value="${escapeAttr(b.action)}" placeholder="e.g., Jump / Interact" /></td>
        <td><input type="text" data-row="${i}" data-field="primary" value="${escapeAttr(b.primary)}" placeholder="e.g., Space" /></td>
        <td><input type="text" data-row="${i}" data-field="alt" value="${escapeAttr(b.alt)}" placeholder="e.g., A Button" /></td>
        <td><button type="button" class="row-del-btn" data-del-row="${i}" title="Remove binding">✕</button></td>
      </tr>`
      )
      .join("");
  }

  function autoFillBindingsFromInputs() {
    const merged = [];
    const seen = new Set();
    const selectedIds = state.inputTypes.length ? state.inputTypes : ["keyboard-mouse"];
    selectedIds.forEach((id) => {
      const inp = DATA.inputTypes.find((x) => x.id === id);
      if (!inp) return;
      inp.defaultBindings.forEach((b) => {
        const key = b.action.toLowerCase();
        if (!seen.has(key)) {
          seen.add(key);
          merged.push({ ...b });
        }
      });
    });
    state.bindings = merged.slice(0, 7);
  }

  // =========================================================================
  // Image References & Mood Board
  // =========================================================================
  function handleReferenceFiles(fileList) {
    const files = Array.from(fileList || []).filter((f) => f.type.startsWith("image/"));
    if (!files.length) return;

    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        state.references.push({
          id: `ref_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
          source: "file",
          name: file.name,
          url: "",
          dataUrl: reader.result,
          category: "Art Style",
          notes: ""
        });
        renderReferences();
        onStateChanged();
      };
      reader.readAsDataURL(file);
    });
    showToast(`Added ${files.length} reference image${files.length > 1 ? "s" : ""}.`, "success");
  }

  function addReferenceFromUrl() {
    const url = $("refUrlInput").value.trim();
    if (!url) return;
    if (!/^https?:\/\/.+/i.test(url)) {
      showToast("Please enter a valid http:// or https:// image URL.", "error");
      return;
    }
    const category = $("refUrlCategory").value;
    const filename = url.split("/").pop().split("?")[0] || "reference-image";
    state.references.push({
      id: `ref_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      source: "url",
      name: filename,
      url,
      dataUrl: "",
      category,
      notes: ""
    });
    $("refUrlInput").value = "";
    renderReferences();
    onStateChanged();
    showToast("Added image URL reference.", "success");
  }

  function renderReferences() {
    const grid = $("referencesGrid");
    const empty = $("referencesEmptyHint");
    empty.hidden = state.references.length > 0;

    const categories = ["Art Style", "Environment", "Character", "UI / HUD", "Lighting / Palette", "Gameplay"];
    grid.innerHTML = state.references
      .map((ref, idx) => {
        const imgSrc = ref.source === "url" ? ref.url : ref.dataUrl;
        const catOptions = categories
          .map((c) => `<option value="${escapeAttr(c)}" ${ref.category === c ? "selected" : ""}>${escapeHtml(c)}</option>`)
          .join("");
        return `
        <div class="ref-card">
          <div class="ref-img-wrap">
            ${
              imgSrc
                ? `<img src="${escapeAttr(imgSrc)}" alt="${escapeAttr(ref.name)}" />`
                : `<div style="display:flex;align-items:center;justify-content:center;height:100%;color:#64748b;font-size:0.78rem;padding:12px;text-align:center;">Local file: ${escapeHtml(ref.name)}<br/>(Re-drop to preview)</div>`
            }
            <button type="button" class="ref-remove-btn" data-remove-ref="${idx}" title="Remove reference">✕</button>
          </div>
          <div class="ref-body">
            <span class="ref-filename" title="${escapeAttr(ref.url || ref.name)}">${escapeHtml(ref.name)}</span>
            <select class="select input-sm" data-ref-idx="${idx}" data-ref-field="category">${catOptions}</select>
            <input type="text" class="input-sm" data-ref-idx="${idx}" data-ref-field="notes" value="${escapeAttr(ref.notes || "")}" placeholder="What should the AI take from this image?" />
          </div>
        </div>`;
      })
      .join("");
  }

  // =========================================================================
  // AI Providers (Google Gemini, OpenAI, Anthropic Claude) + Offline Generator
  // =========================================================================
  function updateAiStatusUI() {
    const p = DATA.aiProviders[aiConfig.provider] || DATA.aiProviders.offline;
    const isConnected = aiConfig.provider !== "offline" && Boolean(aiConfig.keys[aiConfig.provider]);
    $("aiStatusDot").classList.toggle("connected", isConnected);
    $("aiStatusLabel").textContent = isConnected ? `AI: ${p.shortName}` : "AI: Offline";
    $("quickProviderSelect").value = aiConfig.provider;
  }

  function openAiModal() {
    $("aiModalBackdrop").hidden = false;
    renderAiModalFields();
  }

  function closeAiModal() {
    $("aiModalBackdrop").hidden = true;
    updateAiStatusUI();
  }

  function renderAiModalFields() {
    $("providerCards")
      .querySelectorAll("[data-provider]")
      .forEach((c) => c.classList.toggle("selected", c.dataset.provider === modalSelectedProvider));

    const prov = DATA.aiProviders[modalSelectedProvider];
    const keySec = $("providerKeySection");

    if (!prov.requiresKey) {
      keySec.style.display = "none";
      return;
    }

    keySec.style.display = "flex";
    $("aiModelSelect").innerHTML = prov.models
      .map((m) => `<option value="${escapeAttr(m)}">${escapeHtml(m)}</option>`)
      .join("");
    $("aiModelSelect").value = aiConfig.models[prov.id] || prov.defaultModel;
    $("aiApiKeyInput").value = aiConfig.keys[prov.id] || "";
    $("aiApiKeyInput").placeholder = prov.keyPlaceholder;
    $("aiApiKeyInput").type = "password";
    $("toggleKeyVisibilityBtn").textContent = "Show";
    $("aiKeyHelpLink").href = prov.helpUrl;
  }

  async function handleRandomize(target, buttonEl) {
    const providerId = aiConfig.provider;
    setButtonLoading(buttonEl, true);

    try {
      if (providerId === "offline" || !aiConfig.keys[providerId]) {
        if (providerId !== "offline" && !aiConfig.keys[providerId]) {
          showToast(`No ${DATA.aiProviders[providerId].shortName} API key saved — using Built-in Randomizer.`, "info");
        }
        applyOfflineRandomize(target);
        showToast(getSuccessMessage(target, "Built-in Randomizer"), "success");
      } else {
        const result = await callAiProvider(providerId, target);
        applyAiResult(target, result);
        showToast(getSuccessMessage(target, DATA.aiProviders[providerId].name), "success");
      }
    } catch (err) {
      console.error("AI Randomize error:", err);
      showToast(`${DATA.aiProviders[providerId]?.shortName || "AI"} error: ${err.message}. Falling back to built-in randomizer.`, "error");
      applyOfflineRandomize(target);
    } finally {
      setButtonLoading(buttonEl, false);
      renderAll();
      saveDraft();
    }
  }

  function getSuccessMessage(target, sourceName) {
    const labels = {
      name: "Generated a fresh game title",
      pitch: "Filled elevator pitch",
      palette: "Generated a matching color palette",
      loop: "Brainstormed core game loop",
      all: "Randomized full game concept"
    };
    return `${labels[target] || "Updated"} via ${sourceName}!`;
  }

  function applyOfflineRandomize(target) {
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
    const banks = DATA.promptBanks;

    if (target === "name" || target === "all") {
      state.name = `${pick(banks.titlePrefix)} ${pick(banks.titleSuffix)}`;
    }

    if (target === "pitch" || target === "all") {
      if (target === "all") {
        const dim = pick(DATA.dimensions.slice(0, 4));
        state.dimension = dim.id;
        const count = Math.random() < 0.65 ? 2 : 1;
        state.genres = shuffle(DATA.genres).slice(0, count);
      }
      state.setting = pick(banks.settings);
      state.protagonist = pick(banks.protagonists);
      state.coreGoal = pick(banks.goals);
      state.mainObstacle = pick(banks.obstacles);
      state.uniqueHook = pick(banks.hooks);
    }

    if (target === "palette" || target === "all") {
      const pal = pick(DATA.colorPalettes);
      state.paletteId = pal.id;
      state.palette = { ...pal.colors };
    }

    if (target === "loop" || target === "all") {
      state.loopObserve = pick(banks.loopObserve);
      state.loopAction = pick(banks.loopAction);
      state.loopChallenge = pick(banks.loopChallenge);
      state.loopReward = pick(banks.loopReward);
      state.loopProgression = pick(banks.loopProgression);
      state.winCondition = pick(banks.winConditions);
      state.loseCondition = pick(banks.loseConditions);
    }

    if (target === "all") {
      const compatibleStyles = DATA.graphicsStyles.filter((g) => g.dimensions.includes(state.dimension));
      const gStyle = pick(compatibleStyles.length ? compatibleStyles : DATA.graphicsStyles);
      state.graphicsStyle = gStyle.id;
      state.graphicsTechs = shuffle(DATA.graphicsTechCloud).slice(0, 3).map((t) => t.label);
      state.perspective = state.dimension === "Text-Based" ? "Text Stream / Terminal" : pick(DATA.perspectives.slice(0, 7));
      state.moodStyles = [pick(DATA.moodStyles), pick(DATA.moodStyles)].filter((v, i, a) => a.indexOf(v) === i);
      state.audioStyle = pick(DATA.audioStyles);
      state.mechanics = shuffle(DATA.mechanicsList).slice(0, 4);
      state.inputTypes = state.dimension === "Text-Based" ? ["text-parser", "keyboard-only"] : [pick(["keyboard-mouse", "keyboard-only", "controller"])];
      autoFillBindingsFromInputs();
    }
  }

  function buildAiPromptForTarget(target) {
    const context = `Current game context:
- Name: ${state.name || "(not chosen yet)"}
- Dimension: ${state.dimension}
- Genre(s): ${formatGenresText()}${state.customGenre ? ` (${state.customGenre})` : ""}
- Graphics Style: ${getSelectedGraphicsObj()?.name || state.graphicsCustom || "any"}
- Setting: ${state.setting || "(empty)"}
- Protagonist: ${state.protagonist || "(empty)"}
- Core Goal: ${state.coreGoal || "(empty)"}
- Unique Hook: ${state.uniqueHook || "(empty)"}`;

    if (target === "name") {
      return `${context}
Invent ONE unforgettable, original indie video game title that fits this concept (or invent a vivid fresh concept if fields are empty).
Return ONLY valid JSON: { "name": "string" }`;
    }

    if (target === "pitch") {
      return `${context}
Fill in a punchy fill-in-the-blank elevator pitch for this game. Keep each field concise (6-16 words, lowercase phrase that slots naturally into a sentence).
Return ONLY valid JSON:
{
  "setting": "a ...",
  "protagonist": "a ...",
  "coreGoal": "verb phrase...",
  "mainObstacle": "noun phrase...",
  "uniqueHook": "clause describing the gameplay twist..."
}`;
    }

    if (target === "palette") {
      return `${context}
Design a cohesive 5-color game palette (6-digit hex codes like #1A2B3C) that fits the game's mood, readability, and genre. Ensure strong contrast between background and text.
Return ONLY valid JSON:
{
  "primary": "#HEX",
  "secondary": "#HEX",
  "accent": "#HEX",
  "background": "#HEX",
  "text": "#HEX"
}`;
    }

    if (target === "loop") {
      return `${context}
Design a crisp 5-step core game loop plus win and lose conditions tailored to this game. Keep each entry to 1 vivid, actionable sentence.
Return ONLY valid JSON:
{
  "loopObserve": "string",
  "loopAction": "string",
  "loopChallenge": "string",
  "loopReward": "string",
  "loopProgression": "string",
  "winCondition": "string",
  "loseCondition": "string"
}`;
    }

    // Full game concept ("all")
    const validGraphicIds = DATA.graphicsStyles.map((g) => g.id).join(", ");
    const validDims = DATA.dimensions.map((d) => d.id).join(", ");
    const validGenres = DATA.genres.join(", ");
    return `Invent a completely fresh, cohesive, creative indie video game concept for a Game Design Document.
Return ONLY valid JSON with these exact keys:
{
  "name": "Original catchy title",
  "dimension": "one of: ${validDims}",
  "genres": ["1 to 2 genres chosen from: ${validGenres}"],
  "graphicsStyle": "one of: ${validGraphicIds}",
  "setting": "lowercase noun phrase (6-14 words)",
  "protagonist": "lowercase noun phrase (6-14 words)",
  "coreGoal": "lowercase verb phrase (6-14 words)",
  "mainObstacle": "lowercase noun phrase (6-14 words)",
  "uniqueHook": "lowercase clause (8-18 words)",
  "loopObserve": "1 sentence",
  "loopAction": "1 sentence",
  "loopChallenge": "1 sentence",
  "loopReward": "1 sentence",
  "loopProgression": "1 sentence",
  "winCondition": "1 sentence",
  "loseCondition": "1 sentence",
  "palette": {
    "primary": "#HEX",
    "secondary": "#HEX",
    "accent": "#HEX",
    "background": "#HEX",
    "text": "#HEX"
  }
}`;
  }

  async function callAiProvider(providerId, target) {
    const apiKey = aiConfig.keys[providerId];
    const model = aiConfig.models[providerId] || DATA.aiProviders[providerId].defaultModel;
    const systemPrompt = "You are a creative indie game director. Always reply with strictly valid raw JSON matching the requested schema, with no markdown fences or extra commentary.";
    const userPrompt = buildAiPromptForTarget(target);

    let rawText = "";

    if (providerId === "google") {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents: [{ parts: [{ text: userPrompt }] }],
          generationConfig: {
            temperature: 1.0,
            responseMimeType: "application/json"
          }
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error?.message || `HTTP ${res.status}`);
      rawText = data.candidates?.[0]?.content?.parts?.[0]?.text || "";
    } else if (providerId === "openai") {
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model,
          temperature: 1.0,
          response_format: { type: "json_object" },
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userPrompt }
          ]
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error?.message || `HTTP ${res.status}`);
      rawText = data.choices?.[0]?.message?.content || "";
    } else if (providerId === "claude") {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": apiKey,
          "anthropic-version": "2023-06-01",
          "anthropic-dangerous-direct-browser-access": "true"
        },
        body: JSON.stringify({
          model,
          max_tokens: 900,
          temperature: 1.0,
          system: systemPrompt,
          messages: [{ role: "user", content: userPrompt }]
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error?.message || `HTTP ${res.status}`);
      rawText = data.content?.[0]?.text || "";
    }

    return parseJsonLoosely(rawText);
  }

  function parseJsonLoosely(text) {
    const cleaned = String(text || "")
      .trim()
      .replace(/^```(?:json)?\s*/i, "")
      .replace(/\s*```$/i, "")
      .trim();
    const start = cleaned.indexOf("{");
    const end = cleaned.lastIndexOf("}");
    if (start === -1 || end === -1) throw new Error("AI response did not contain JSON");
    return JSON.parse(cleaned.slice(start, end + 1));
  }

  function applyAiResult(target, data) {
    if (!data || typeof data !== "object") return;

    if (data.name) state.name = String(data.name).trim();
    if (data.dimension && DATA.dimensions.some((d) => d.id === data.dimension)) {
      state.dimension = data.dimension;
    }
    if (Array.isArray(data.genres)) {
      const valid = data.genres.filter((g) => DATA.genres.includes(g));
      if (valid.length) state.genres = valid;
    } else if (data.genre && DATA.genres.includes(data.genre)) {
      state.genres = [data.genre];
    }
    if (data.graphicsStyle && DATA.graphicsStyles.some((g) => g.id === data.graphicsStyle)) {
      state.graphicsStyle = data.graphicsStyle;
    }

    const stringKeys = [
      "setting", "protagonist", "coreGoal", "mainObstacle", "uniqueHook",
      "loopObserve", "loopAction", "loopChallenge", "loopReward", "loopProgression",
      "winCondition", "loseCondition"
    ];
    stringKeys.forEach((k) => {
      if (typeof data[k] === "string" && data[k].trim()) {
        state[k] = data[k].trim();
      }
    });

    const palSource = target === "palette" ? data : data.palette;
    if (palSource && typeof palSource === "object") {
      ["primary", "secondary", "accent", "background", "text"].forEach((k) => {
        if (typeof palSource[k] === "string" && /^#[0-9A-Fa-f]{6}$/.test(palSource[k].trim())) {
          state.palette[k] = palSource[k].trim().toUpperCase();
          state.paletteId = "custom";
        }
      });
    }
  }

  // =========================================================================
  // Markdown Design Document & AI Prompt Generator
  // =========================================================================
  function getSelectedGraphicsObj() {
    return DATA.graphicsStyles.find((g) => g.id === state.graphicsStyle) || null;
  }

  function generateMarkdown() {
    const title = state.name.trim() || "[Untitled Game]";
    const baseGenres = formatGenresText();
    const genreLabel = state.customGenre.trim()
      ? (state.genres.length ? `${baseGenres} (${state.customGenre.trim()})` : state.customGenre.trim())
      : baseGenres;
    const perspectiveLabel = state.customPerspective.trim()
      ? `${state.perspective} — ${state.customPerspective.trim()}`
      : state.perspective;

    const gfx = getSelectedGraphicsObj();
    const gfxName = state.graphicsCustom.trim()
      ? (gfx ? `${gfx.name} + ${state.graphicsCustom.trim()}` : state.graphicsCustom.trim())
      : (gfx ? gfx.name : "Custom Style");

    const setting = state.setting.trim() || "[describe setting / world]";
    const protagonist = state.protagonist.trim() || "[describe protagonist / player role]";
    const coreGoal = state.coreGoal.trim() || "[describe core objective]";
    const mainObstacle = state.mainObstacle.trim() || "[describe primary obstacle or antagonist]";
    const uniqueHook = state.uniqueHook.trim() || "[describe the signature twist or hook]";

    const pitchSentence = `**${title}** is a **${state.dimension} ${genreLabel}** game set in ${setting} where you play as ${protagonist} who must ${coreGoal} while overcoming ${mainObstacle}, with the unique twist that ${uniqueHook}.`;

    const allMoods = [...state.moodStyles];
    if (state.customMood.trim()) allMoods.push(state.customMood.trim());

    const allMechanics = [...state.mechanics];
    if (state.customMechanics.trim()) allMechanics.push(state.customMechanics.trim());

    const selectedInputLabels = state.inputTypes
      .map((id) => DATA.inputTypes.find((x) => x.id === id)?.name)
      .filter(Boolean);
    if (state.customInputType.trim()) selectedInputLabels.push(state.customInputType.trim());

    const scopeObj = DATA.scopes.find((s) => s.id === state.scope) || DATA.scopes[1];
    const checkedDeliverables = DATA.promptDeliverables.filter((d) => state.deliverables.includes(d.id));

    const lines = [];

    if (state.wrapAsPrompt) {
      lines.push(`# AI Game Development Prompt: ${title}`);
      lines.push("");
      lines.push(
        `> **System Role & Task:** You are an expert game designer, art director, and gameplay engineer. Using the Game Design Document below as the single source of truth, design and build **${title}** targeting **${state.engine}** at **${scopeObj.name}** scope.`
      );
      lines.push("");
      if (checkedDeliverables.length) {
        lines.push("**Requested Deliverables:**");
        checkedDeliverables.forEach((d) => lines.push(`- ${d.label}`));
        lines.push("");
      }
      lines.push("---");
      lines.push("");
    }

    lines.push(`# Game Design Document: ${title}`);
    lines.push("");
    lines.push("## 1. High-Concept Pitch");
    lines.push("");
    lines.push(`> ${pitchSentence}`);
    lines.push("");
    lines.push(`- **Title:** ${title}`);
    lines.push(`- **Dimension / Format:** ${state.dimension}`);
    lines.push(`- **Genre:** ${genreLabel}`);
    lines.push(`- **Camera / Perspective:** ${perspectiveLabel}`);
    lines.push(`- **Player Mode:** ${state.playerMode}`);
    lines.push("");

    lines.push("## 2. Visual Direction & Graphics Style");
    lines.push("");
    lines.push(`- **Graphics Style:** ${gfxName}${gfx ? ` *(${gfx.era})*` : ""}`);
    if (gfx) {
      lines.push(`- **Rendering Directive:** ${gfx.aiDirective}`);
    }
    if (state.graphicsTechs.length) {
      lines.push(`- **Graphics Technologies & Effects:** ${state.graphicsTechs.join(", ")}`);
    }
    if (state.graphicsNotes.trim()) {
      lines.push(`- **Additional Shader / Art Notes:** ${state.graphicsNotes.trim()}`);
    }
    if (allMoods.length) {
      lines.push(`- **Atmosphere & Mood:** ${allMoods.join(", ")}`);
    }
    lines.push("");

    lines.push("## 3. Color Palette");
    lines.push("");
    lines.push("| Role | Hex Code | Usage Guidance |");
    lines.push("| :--- | :--- | :--- |");
    lines.push(`| **Primary** | \`${state.palette.primary}\` | Main hero elements, key interactables, focal lighting |`);
    lines.push(`| **Secondary** | \`${state.palette.secondary}\` | Supporting structures, hazards, secondary UI accents |`);
    lines.push(`| **Accent** | \`${state.palette.accent}\` | Pickups, highlights, call-to-action buttons, critical VFX |`);
    lines.push(`| **Background** | \`${state.palette.background}\` | World canvas, skybox, shadow base, HUD backing |`);
    lines.push(`| **UI / Text** | \`${state.palette.text}\` | Readable typography, icons, HUD indicators |`);
    lines.push("");

    lines.push("## 4. Core Game Loop & Mechanics");
    lines.push("");
    lines.push("```text");
    lines.push("Observe -> Core Action -> Challenge -> Reward -> Progression (Repeat)");
    lines.push("```");
    lines.push("");
    lines.push(`1. **Observe / Start:** ${state.loopObserve.trim() || "_[Describe what the player sees and plans first]_"}`);
    lines.push(`2. **Core Action:** ${state.loopAction.trim() || "_[Describe the moment-to-moment player actions]_"}`);
    lines.push(`3. **Challenge / Risk:** ${state.loopChallenge.trim() || "_[Describe enemies, hazards, or tension]_"}`);
    lines.push(`4. **Reward / Feedback:** ${state.loopReward.trim() || "_[Describe rewards, juice, and feedback]_"}`);
    lines.push(`5. **Progression / Meta Loop:** ${state.loopProgression.trim() || "_[Describe upgrades, unlocks, or escalation]_"}`);
    lines.push("");
    lines.push(`- **Win Condition:** ${state.winCondition.trim() || "_[Define how the player wins]_"}`);
    lines.push(`- **Lose / Failure State:** ${state.loseCondition.trim() || "_[Define failure and restart flow]_"}`);
    if (allMechanics.length) {
      lines.push(`- **Key Mechanics:** ${allMechanics.join(", ")}`);
    }
    lines.push("");

    lines.push("## 5. Controls & Input Types");
    lines.push("");
    lines.push(`- **Supported Inputs:** ${selectedInputLabels.length ? selectedInputLabels.join(", ") : "Keyboard & Mouse"}`);
    lines.push("");
    const validBindings = state.bindings.filter((b) => b.action.trim() || b.primary.trim());
    if (validBindings.length) {
      lines.push("| Action | Primary Input | Alt / Controller |");
      lines.push("| :--- | :--- | :--- |");
      validBindings.forEach((b) => {
        lines.push(`| ${escapePipe(b.action || "—")} | ${escapePipe(b.primary || "—")} | ${escapePipe(b.alt || "—")} |`);
      });
      lines.push("");
    }

    lines.push("## 6. Audio, Engine & Scope");
    lines.push("");
    lines.push(`- **Audio & Music Vibe:** ${state.audioStyle || "Dynamic Adaptive Soundtrack"}`);
    if (state.audioNotes.trim()) {
      lines.push(`- **Audio Notes:** ${state.audioNotes.trim()}`);
    }
    lines.push(`- **Target Engine / Stack:** ${state.engine}`);
    lines.push(`- **Target Scope:** **${scopeObj.name}** — ${scopeObj.desc}`);
    if (state.extraNotes.trim()) {
      lines.push("");
      lines.push("### Additional Notes & Constraints");
      lines.push(state.extraNotes.trim());
    }
    lines.push("");

    lines.push("## 7. Image References & Mood Board");
    lines.push("");
    if (state.references.length) {
      const hasLocalFiles = state.references.some((r) => r.source === "file");
      if (hasLocalFiles) {
        lines.push("> *Note for Multimodal AI:* Attach the local reference image files listed below alongside this prompt so the model can inspect them directly.");
        lines.push("");
      }
      lines.push("| # | Category | Reference File / URL | Direction Notes |");
      lines.push("| :--- | :--- | :--- | :--- |");
      state.references.forEach((ref, i) => {
        const loc = ref.source === "url" ? `[${ref.name}](${ref.url})` : `\`${ref.name}\` *(local attachment)*`;
        lines.push(`| ${i + 1} | ${escapePipe(ref.category)} | ${escapePipe(loc)} | ${escapePipe(ref.notes || "Visual inspiration")} |`);
      });
      const urlRefs = state.references.filter((r) => r.source === "url");
      if (urlRefs.length) {
        lines.push("");
        urlRefs.forEach((ref) => {
          lines.push(`![${ref.category}: ${ref.name}](${ref.url})`);
        });
      }
    } else {
      lines.push("_No external reference images attached. Rely on the Graphics Style, Rendering Directive, and Color Palette above._");
    }

    if (state.wrapAsPrompt) {
      lines.push("");
      lines.push("---");
      lines.push("");
      lines.push("**Implementation Guidance:** Keep the core game loop playable and responsive first, enforce the exact color palette hex codes above, and clearly comment architecture and tuning constants so I can iterate quickly.");
    }

    return lines.join("\n");
  }

  function onStateChanged() {
    updateMarkdownOutput();
    updateCompletionBadge();
    saveDraft();
  }

  function updateMarkdownOutput() {
    const md = generateMarkdown();
    $("markdownOutput").value = md;
    $("markdownRendered").innerHTML = renderSimpleMarkdown(md);

    const words = md.trim() ? md.trim().split(/\s+/).length : 0;
    const estTokens = Math.max(1, Math.round(md.length / 4));
    $("wordCountBadge").textContent = `${words} words`;
    $("tokenCountBadge").textContent = `~${estTokens} tokens`;
  }

  function setPreviewTab(tab) {
    const isRaw = tab === "raw";
    $("tabRawBtn").classList.toggle("active", isRaw);
    $("tabRawBtn").setAttribute("aria-selected", String(isRaw));
    $("tabRenderedBtn").classList.toggle("active", !isRaw);
    $("tabRenderedBtn").setAttribute("aria-selected", String(!isRaw));
    $("markdownOutput").hidden = !isRaw;
    $("markdownRendered").hidden = isRaw;
  }

  function updateCompletionBadge() {
    let done = 0;
    if (state.name.trim() || state.setting.trim() || state.coreGoal.trim()) done++;
    if (state.dimension && state.perspective) done++;
    if (state.graphicsStyle || state.graphicsCustom.trim()) done++;
    if (state.moodStyles.length || state.customMood.trim()) done++;
    if (state.loopObserve.trim() || state.loopAction.trim() || state.winCondition.trim()) done++;
    if (state.inputTypes.length || state.customInputType.trim()) done++;
    if (state.engine && state.scope) done++;
    if (state.references.length) done++;
    $("completionText").textContent = `${done} / 8 sections`;
  }

  // Lightweight safe Markdown -> HTML previewer (no external dependency required)
  function renderSimpleMarkdown(md) {
    const lines = md.split("\n");
    let html = "";
    let inList = false;
    let inOrdered = false;
    let inTable = false;
    let inCode = false;

    const closeBlocks = () => {
      if (inList) { html += "</ul>"; inList = false; }
      if (inOrdered) { html += "</ol>"; inOrdered = false; }
      if (inTable) { html += "</tbody></table>"; inTable = false; }
    };

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];

      if (line.trim().startsWith("```")) {
        closeBlocks();
        if (!inCode) {
          inCode = true;
          html += `<pre style="background:#080b12;padding:10px 12px;border-radius:8px;overflow:auto;border:1px solid rgba(255,255,255,0.08);"><code>`;
        } else {
          inCode = false;
          html += "</code></pre>";
        }
        continue;
      }
      if (inCode) {
        html += escapeHtml(line) + "\n";
        continue;
      }

      const trimmed = line.trim();
      if (!trimmed) {
        closeBlocks();
        continue;
      }

      if (trimmed === "---") {
        closeBlocks();
        html += `<hr style="border:none;border-top:1px solid rgba(255,255,255,0.1);margin:14px 0;"/>`;
        continue;
      }

      // Table
      if (trimmed.startsWith("|") && trimmed.endsWith("|")) {
        const cells = trimmed.slice(1, -1).split("|").map((c) => c.trim());
        const isSeparator = cells.every((c) => /^:?-{2,}:?$/.test(c));
        if (isSeparator) continue;

        if (!inTable) {
          closeBlocks();
          inTable = true;
          html += "<table><thead><tr>" + cells.map((c) => `<th>${formatInlineMd(c)}</th>`).join("") + "</tr></thead><tbody>";
        } else {
          html += "<tr>" + cells.map((c) => `<td>${formatInlineMd(c)}</td>`).join("") + "</tr>";
        }
        continue;
      } else if (inTable) {
        html += "</tbody></table>";
        inTable = false;
      }

      // Headings
      const hMatch = trimmed.match(/^(#{1,3})\s+(.*)$/);
      if (hMatch) {
        closeBlocks();
        const level = hMatch[1].length;
        html += `<h${level}>${formatInlineMd(hMatch[2])}</h${level}>`;
        continue;
      }

      // Blockquote
      if (trimmed.startsWith("> ")) {
        closeBlocks();
        html += `<blockquote>${formatInlineMd(trimmed.slice(2))}</blockquote>`;
        continue;
      }

      // Unordered list
      if (trimmed.startsWith("- ")) {
        if (inOrdered) { html += "</ol>"; inOrdered = false; }
        if (!inList) { html += "<ul>"; inList = true; }
        html += `<li>${formatInlineMd(trimmed.slice(2))}</li>`;
        continue;
      }

      // Ordered list
      const olMatch = trimmed.match(/^\d+\.\s+(.*)$/);
      if (olMatch) {
        if (inList) { html += "</ul>"; inList = false; }
        if (!inOrdered) { html += "<ol>"; inOrdered = true; }
        html += `<li>${formatInlineMd(olMatch[1])}</li>`;
        continue;
      }

      // Image
      const imgMatch = trimmed.match(/^!\[([^\]]*)\]\((https?:\/\/[^)]+)\)$/);
      if (imgMatch) {
        closeBlocks();
        html += `<p><img src="${escapeAttr(imgMatch[2])}" alt="${escapeAttr(imgMatch[1])}" style="max-width:100%;border-radius:8px;border:1px solid rgba(255,255,255,0.12);" /></p>`;
        continue;
      }

      closeBlocks();
      html += `<p>${formatInlineMd(trimmed)}</p>`;
    }

    closeBlocks();
    if (inCode) html += "</code></pre>";
    return html;
  }

  function formatInlineMd(text) {
    let safe = escapeHtml(text);
    // Inline code
    safe = safe.replace(/`([^`]+)`/g, (_, code) => {
      const swatch = /^#[0-9A-Fa-f]{6}$/.test(code)
        ? `<span style="display:inline-block;width:10px;height:10px;border-radius:2px;background:${code};border:1px solid rgba(255,255,255,0.35);margin-right:4px;vertical-align:middle;"></span>`
        : "";
      return `<code>${swatch}${code}</code>`;
    });
    // Links
    safe = safe.replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, `<a href="$2" target="_blank" rel="noopener noreferrer" style="color:#38bdf8;">$1</a>`);
    // Bold
    safe = safe.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    // Italic
    safe = safe.replace(/\*([^*]+)\*/g, "<em>$1</em>");
    safe = safe.replace(/_([^_]+)_/g, "<em>$1</em>");
    return safe;
  }

  // =========================================================================
  // Export / Import / Clipboard / Lightbox
  // =========================================================================
  async function copyMarkdown() {
    const md = $("markdownOutput").value;
    try {
      await navigator.clipboard.writeText(md);
      showToast("Markdown prompt copied to clipboard!", "success");
    } catch (_) {
      $("markdownOutput").select();
      document.execCommand("copy");
      showToast("Markdown prompt copied to clipboard!", "success");
    }
  }

  function downloadMarkdown() {
    const md = $("markdownOutput").value;
    const slug = slugify(state.name || "game-design-document");
    downloadFile(`${slug}-gdd.md`, md, "text/markdown;charset=utf-8");
    showToast(`Downloaded ${slug}-gdd.md`, "success");
  }

  function exportProjectJson() {
    const slug = slugify(state.name || "game-design-document");
    downloadFile(`${slug}-gdd.json`, JSON.stringify(state, null, 2), "application/json;charset=utf-8");
    showToast(`Saved ${slug}-gdd.json`, "success");
  }

  function importProjectJson(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        state = normalizeState(parsed);
        renderAll();
        saveDraft();
        showToast(`Imported "${state.name || file.name}"!`, "success");
      } catch (_) {
        showToast("Invalid JSON file.", "error");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  }

  function openLightbox(styleId) {
    const g = DATA.graphicsStyles.find((x) => x.id === styleId);
    if (!g) return;
    activeLightboxStyleId = styleId;
    $("lightboxTitle").textContent = `${g.name} (${g.era})`;
    $("lightboxDesc").textContent = g.summary;
    $("lightboxImg").src = g.image;
    $("lightboxImg").alt = g.name;
    $("lightboxDirective").textContent = g.aiDirective;
    $("lightboxBackdrop").hidden = false;
  }

  function closeLightbox() {
    $("lightboxBackdrop").hidden = true;
    activeLightboxStyleId = null;
  }

  function setupScrollSpy() {
    const links = Array.from(document.querySelectorAll(".section-nav .nav-pill"));
    const sections = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === id));
          }
        });
      },
      { rootMargin: "-25% 0px -65% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
  }

  // =========================================================================
  // Helpers
  // =========================================================================
  function toggleArrayItem(arr, val) {
    const idx = arr.indexOf(val);
    if (idx >= 0) arr.splice(idx, 1);
    else arr.push(val);
  }

  function setButtonLoading(btn, isLoading) {
    if (!btn) return;
    btn.disabled = isLoading;
    const spinner = btn.querySelector(".btn-spinner");
    if (spinner) spinner.hidden = !isLoading;
  }

  function showToast(message, type = "info") {
    const container = $("toastContainer");
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transition = "opacity 0.25s ease";
      setTimeout(() => toast.remove(), 260);
    }, 3200);
  }

  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function slugify(str) {
    return (
      String(str || "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "") || "game-design-document"
    );
  }

  function shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function getContrastColor(hex) {
    const clean = String(hex || "#000000").replace("#", "");
    if (clean.length !== 6) return "#000000";
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    const yiq = (r * 299 + g * 587 + b * 114) / 1000;
    return yiq >= 135 ? "#0B0F18" : "#FFFFFF";
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function escapeAttr(str) {
    return escapeHtml(str);
  }

  function escapePipe(str) {
    return String(str || "").replace(/\|/g, "\\|").replace(/\r?\n/g, " ");
  }

  document.addEventListener("DOMContentLoaded", init);
})();
