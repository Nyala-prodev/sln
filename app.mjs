(() => {
const { ACCESS_PASSWORD, LITERACY_AREAS, SECTIONS } = globalThis.SLN_DATA;

const WINDOW_MODES = new Set(["closed", "open", "minimized", "maximized"]);

function verifyPassword(candidate, expected = ACCESS_PASSWORD) {
  return typeof candidate === "string" && candidate === expected;
}

function findArea(areaId) {
  return LITERACY_AREAS.find((area) => area.id === areaId) ?? null;
}

function normalizeSectionId(sectionId) {
  return SECTIONS.some((section) => section.id === sectionId)
    ? sectionId
    : SECTIONS[0].id;
}

function transitionWindowMode(currentMode, action) {
  const current = WINDOW_MODES.has(currentMode) ? currentMode : "closed";

  if (action === "close") return "closed";
  if (action === "open") return "open";
  if (action === "minimize" && ["open", "maximized"].includes(current)) {
    return "minimized";
  }
  if (action === "restore" && current === "minimized") return "open";
  if (action === "toggleMaximize" && current === "open") return "maximized";
  if (action === "toggleMaximize" && current === "maximized") return "open";

  return current;
}

function shouldRestoreFromDock(windowMode, activeAreaId, requestedAreaId) {
  return windowMode === "minimized" && activeAreaId === requestedAreaId;
}

const ACCENT_COLORS = Object.freeze({
  blue: "#0071e3",
  yellow: "#f59e0b",
});

const ACCENT_INKS = Object.freeze({
  blue: "#ffffff",
  yellow: "#3c2a06",
});

function initializeWorkspace() {
  const appWindow = document.querySelector("#material-window");
  if (!appWindow) return;

  const dialog = document.querySelector("#password-dialog");
  const form = document.querySelector("#password-form");
  const passwordInput = document.querySelector("#password-input");
  const passwordError = document.querySelector("#password-error");
  const passwordDescription = document.querySelector("#password-description");
  const togglePassword = document.querySelector("#toggle-password");
  const cancelPassword = document.querySelector("#cancel-password");
  const tabsContainer = document.querySelector("#section-tabs");
  const panel = document.querySelector("#section-panel");
  const panelArea = document.querySelector("#panel-area");
  const panelTitle = document.querySelector("#panel-title");
  const panelDescription = document.querySelector("#panel-description");
  const placeholderBadge = document.querySelector("#placeholder-badge");
  const placeholderContent = document.querySelector("#placeholder-content");
  const gamesRoot = document.querySelector("#games-root");
  const windowTitle = document.querySelector("#window-title");
  const closeButton = document.querySelector("#close-window");
  const minimizeButton = document.querySelector("#minimize-window");
  const maximizeButton = document.querySelector("#maximize-window");
  const clock = document.querySelector("#workspace-clock");
  const dockButtons = [...document.querySelectorAll("[data-area-id]")];
  const compactLayout = window.matchMedia("(max-width: 840px)");

  const state = {
    pendingAreaId: null,
    activeAreaId: null,
    activeSectionId: SECTIONS[0].id,
    windowMode: "closed",
    lastDockTrigger: null,
    acceptedPassword: false,
    acceptedAreaId: null,
  };

  function updateClock() {
    const now = new Date();
    clock.dateTime = now.toISOString();
    clock.textContent = new Intl.DateTimeFormat("id-ID", {
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
    }).format(now);
  }

  function updateTabOrientation(event) {
    tabsContainer.setAttribute("aria-orientation", event.matches ? "horizontal" : "vertical");
  }

  function createTabs() {
    const fragment = document.createDocumentFragment();

    SECTIONS.forEach((section, index) => {
      const button = document.createElement("button");
      const number = document.createElement("span");
      const label = document.createElement("span");

      button.id = `tab-${section.id}`;
      button.className = "section-tab";
      button.type = "button";
      button.role = "tab";
      button.dataset.sectionId = section.id;
      button.setAttribute("aria-controls", "section-panel");

      number.className = "tab-number";
      number.textContent = String(index + 1).padStart(2, "0");
      number.setAttribute("aria-hidden", "true");

      label.className = "tab-label";
      label.textContent = section.label;

      button.append(number, label);
      button.addEventListener("click", () => selectSection(section.id, false));
      button.addEventListener("keydown", handleTabKeydown);
      fragment.append(button);
    });

    tabsContainer.append(fragment);
  }

  function handleTabKeydown(event) {
    const tabs = [...tabsContainer.querySelectorAll('[role="tab"]')];
    const currentIndex = tabs.indexOf(event.currentTarget);
    let nextIndex = null;

    if (["ArrowRight", "ArrowDown"].includes(event.key)) {
      nextIndex = (currentIndex + 1) % tabs.length;
    } else if (["ArrowLeft", "ArrowUp"].includes(event.key)) {
      nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = tabs.length - 1;
    }

    if (nextIndex === null) return;
    event.preventDefault();
    const nextTab = tabs[nextIndex];
    selectSection(nextTab.dataset.sectionId, true);
  }

  function selectSection(sectionId, moveFocus) {
    state.activeSectionId = normalizeSectionId(sectionId);
    const section = SECTIONS.find((item) => item.id === state.activeSectionId);
    const activeArea = findArea(state.activeAreaId);

    tabsContainer.querySelectorAll('[role="tab"]').forEach((tab) => {
      const selected = tab.dataset.sectionId === state.activeSectionId;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      if (selected && moveFocus) tab.focus();
    });

    panel.setAttribute("aria-labelledby", `tab-${section.id}`);
    panelArea.textContent = activeArea?.name ?? "Materi Literasi";
    panelTitle.textContent = section.label;
    panelDescription.textContent = section.description;

    const showGames = Boolean(activeArea) && section.id === "tools-implementasi";
    const showMaterials = Boolean(activeArea) && globalThis.SLNMaterials.has(activeArea.id, section.id);
    const materialsRoot = document.querySelector("#materials-root");
    placeholderBadge.hidden = showGames || showMaterials;
    placeholderContent.hidden = showGames || showMaterials;
    materialsRoot.hidden = !showMaterials;
    if (showMaterials) globalThis.SLNMaterials.render(materialsRoot, activeArea.id, section.id);
    else materialsRoot.replaceChildren();
    gamesRoot.hidden = !showGames;
    if (showGames) globalThis.SLNCatalog.mount(gamesRoot, activeArea.id);
    else globalThis.SLNCatalog.reset(gamesRoot);
    panel.scrollTop = 0;
    panel.dataset.rendered = String(showMaterials);
  }

  function syncWindowState() {
    const visible = ["open", "maximized"].includes(state.windowMode);
    appWindow.hidden = !visible;
    appWindow.classList.toggle("is-maximized", state.windowMode === "maximized");
    document.body.dataset.windowActive = String(visible);
    document.body.dataset.windowMode = state.windowMode;
    document.querySelector(".desktop-intro").inert = visible;

    maximizeButton.setAttribute(
      "aria-label",
      state.windowMode === "maximized" ? "Kembalikan ukuran jendela" : "Perbesar jendela",
    );

    dockButtons.forEach((button) => {
      const isActive = button.dataset.areaId === state.activeAreaId && state.windowMode !== "closed";
      const area = findArea(button.dataset.areaId);
      button.setAttribute("aria-pressed", String(isActive));
      button.classList.toggle("is-minimized", isActive && state.windowMode === "minimized");
      button.setAttribute(
        "aria-label",
        isActive && state.windowMode === "minimized" ? `Pulihkan ${area.name}` : area.name,
      );
    });
  }

  function openArea(areaId) {
    const area = findArea(areaId);
    if (!area) return;

    state.activeAreaId = area.id;
    state.activeSectionId = SECTIONS[0].id;
    state.windowMode = transitionWindowMode(state.windowMode, "open");
    appWindow.style.setProperty("--window-accent", ACCENT_COLORS[area.accent]);
    appWindow.style.setProperty("--accent-ink", ACCENT_INKS[area.accent]);
    windowTitle.textContent = area.name;
    selectSection(state.activeSectionId, false);
    syncWindowState();
    closeButton.focus();
  }

  function requestAccess(areaId, trigger) {
    const area = findArea(areaId);
    if (!area) return;

    state.pendingAreaId = area.id;
    state.lastDockTrigger = trigger;
    state.acceptedPassword = false;
    form.reset();
    passwordInput.type = "password";
    passwordInput.removeAttribute("aria-invalid");
    passwordError.hidden = true;
    passwordError.textContent = "";
    togglePassword.querySelector(".eye-label").textContent = "Lihat";
    togglePassword.setAttribute("aria-label", "Tampilkan password");
    passwordDescription.textContent = `Masukkan password untuk membuka ${area.name}.`;
    dialog.showModal();
    passwordInput.focus();
  }

  function closeWindow() {
    globalThis.SLNCatalog.reset(gamesRoot);
    state.windowMode = transitionWindowMode(state.windowMode, "close");
    syncWindowState();
    state.lastDockTrigger?.focus();
  }

  dockButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const areaId = button.dataset.areaId;
      if (shouldRestoreFromDock(state.windowMode, state.activeAreaId, areaId)) {
        state.windowMode = transitionWindowMode(state.windowMode, "restore");
        syncWindowState();
        closeButton.focus();
        return;
      }
      requestAccess(areaId, button);
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!verifyPassword(passwordInput.value)) {
      passwordInput.setAttribute("aria-invalid", "true");
      passwordError.textContent = "Password belum tepat. Periksa kembali penulisannya.";
      passwordError.hidden = false;
      passwordInput.focus();
      passwordInput.select();
      return;
    }

    state.acceptedPassword = true;
    state.acceptedAreaId = state.pendingAreaId;
    dialog.close("accepted");
  });

  cancelPassword.addEventListener("click", () => dialog.close("cancel"));

  togglePassword.addEventListener("click", () => {
    const revealing = passwordInput.type === "password";
    passwordInput.type = revealing ? "text" : "password";
    togglePassword.querySelector(".eye-label").textContent = revealing ? "Sembunyi" : "Lihat";
    togglePassword.setAttribute(
      "aria-label",
      revealing ? "Sembunyikan password" : "Tampilkan password",
    );
    passwordInput.focus();
  });

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close("backdrop");
  });

  dialog.addEventListener("close", () => {
    const areaId = state.acceptedAreaId;
    const shouldOpenArea = state.acceptedPassword && areaId;

    if (!shouldOpenArea) state.lastDockTrigger?.focus();
    state.pendingAreaId = null;
    state.acceptedPassword = false;
    state.acceptedAreaId = null;
    if (shouldOpenArea) openArea(areaId);
  });

  closeButton.addEventListener("click", closeWindow);

  minimizeButton.addEventListener("click", () => {
    state.windowMode = transitionWindowMode(state.windowMode, "minimize");
    syncWindowState();
    dockButtons.find((button) => button.dataset.areaId === state.activeAreaId)?.focus();
  });

  async function enterBrowserFullscreen() {
    if (document.fullscreenElement) return true;
    if (!document.fullscreenEnabled || !document.documentElement.requestFullscreen) return false;

    try {
      await document.documentElement.requestFullscreen();
      return Boolean(document.fullscreenElement);
    } catch (_error) {
      return false;
    }
  }

  maximizeButton.addEventListener("click", async () => {
    const shouldMaximize = state.windowMode !== "maximized";
    const fullscreenRequest = shouldMaximize ? enterBrowserFullscreen() : null;

    state.windowMode = shouldMaximize ? "maximized" : "open";
    syncWindowState();

    if (shouldMaximize) {
      const enteredFullscreen = await fullscreenRequest;
      const message = document.querySelector("#fullscreen-message");
      if (message) {
        message.textContent = enteredFullscreen
          ? ""
          : "Browser menolak mode layar penuh. Izinkan fullscreen pada pengaturan situs.";
      }
    } else if (document.fullscreenElement) {
      await document.exitFullscreen();
    }

    maximizeButton.focus();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !dialog.open && !appWindow.hidden) {
      event.preventDefault();
      closeWindow();
    }
  });

  const fullscreenButtons = [
    document.querySelector("#fullscreen-toggle"),
    document.querySelector("#home-fullscreen"),
  ].filter(Boolean);

  const syncFullscreen = () => {
    const active = Boolean(document.fullscreenElement);
    fullscreenButtons.forEach((button) => {
      button.querySelector("span").textContent = active ? "Keluar layar penuh" : "Layar penuh";
      button.setAttribute("aria-label", active ? "Keluar dari layar penuh" : "Aktifkan layar penuh");
      button.setAttribute("aria-pressed", String(active));
    });
    if (!active && state.windowMode === "maximized") {
      state.windowMode = "open";
      syncWindowState();
    }
  };

  fullscreenButtons.forEach((button) => {
    button.disabled = !document.fullscreenEnabled;
    button.addEventListener("click", async () => {
      const message = document.querySelector("#fullscreen-message");
      const leavingFullscreen = Boolean(document.fullscreenElement);
      const succeeded = leavingFullscreen
        ? await document.exitFullscreen().then(() => true, () => false)
        : await enterBrowserFullscreen();

      if (message) {
        message.textContent = succeeded
          ? ""
          : "Browser menolak mode layar penuh. Izinkan fullscreen pada pengaturan situs.";
      }
      syncFullscreen();
    });
  });
  document.addEventListener("fullscreenchange",syncFullscreen);syncFullscreen();
  createTabs();
  updateTabOrientation(compactLayout);
  compactLayout.addEventListener("change", updateTabOrientation);
  updateClock();
  window.setInterval(updateClock, 30_000);
  syncWindowState();
}

globalThis.SLNCore = Object.freeze({
  findArea,
  normalizeSectionId,
  shouldRestoreFromDock,
  transitionWindowMode,
  verifyPassword,
});

if (typeof document !== "undefined") {
  initializeWorkspace();
}
})();
