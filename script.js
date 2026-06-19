const windowLayer = document.querySelector('.window-layer');
const startButton = document.getElementById('startButton');
const startMenu = document.querySelector('.start-menu');
const clockEl = document.getElementById('clock');

const themePresets = {
  glow: {
    top: '#0d1126',
    mid: '#3d5d99',
    bottom: '#8ea9f5',
    accent1: 'rgba(124, 203, 255, 0.18)',
    accent2: 'rgba(255, 110, 214, 0.12)',
    accent3: 'rgba(110, 93, 255, 0.08)',
  },
  dark: {
    top: '#0a0c18',
    mid: '#2a3158',
    bottom: '#5c6bb8',
    accent1: 'rgba(57, 123, 255, 0.16)',
    accent2: 'rgba(112, 76, 255, 0.1)',
    accent3: 'rgba(18, 182, 210, 0.06)',
  },
  light: {
    top: '#eef4ff',
    mid: '#a8bff3',
    bottom: '#f7d2ff',
    accent1: 'rgba(101, 152, 255, 0.18)',
    accent2: 'rgba(255, 166, 210, 0.16)',
    accent3: 'rgba(120, 90, 255, 0.07)',
  },
};

const appDefinitions = {
  explorer: {
    title: 'Explorer',
    iconClass: 'icon-folder',
    width: 620,
    height: 420,
    content: `
      <div class="file-panel">
        <div class="file-toolbar">
          <span class="file-path">Home / Projects</span>
          <span class="file-path">Today</span>
        </div>
        <div class="file-list">
          <button class="file-item">📄 Design Brief</button>
          <button class="file-item">🖼 Wallpaper</button>
          <button class="file-item">📦 Assets</button>
          <button class="file-item">🎵 Audio</button>
          <button class="file-item">🎞 Clips</button>
          <button class="file-item">📁 Shared</button>
        </div>
      </div>
    `,
  },
  gallery: {
    title: 'Gallery',
    iconClass: 'icon-photo',
    width: 560,
    height: 420,
    content: `
      <div class="gallery-panel">
        <div class="gallery-grid">
          <div class="gallery-card"></div>
          <div class="gallery-card"></div>
          <div class="gallery-card"></div>
          <div class="gallery-card"></div>
          <div class="gallery-card"></div>
          <div class="gallery-card"></div>
        </div>
      </div>
    `,
  },
  settings: {
    title: 'Settings',
    iconClass: 'icon-gear',
    width: 760,
    height: 500,
    content: `
      <div class="settings-panel">
        <nav class="side-nav">
          <button class="active" data-settings-page="system">System</button>
          <button data-settings-page="bluetooth">Bluetooth</button>
          <button data-settings-page="network">Network</button>
          <button data-settings-page="personalization">Personalization</button>
        </nav>
        <div class="settings-body">
          <section class="settings-page active" data-page="system">
            <div class="settings-overview">
              <div>
                <p class="eyebrow">Preferences</p>
                <h4>Display & sound</h4>
              </div>
              <span class="summary-pill">Glass mode: On</span>
            </div>
            <div class="setting-row">
              <label>Transparency</label>
              <button class="switch on" data-setting="transparency"></button>
            </div>
            <div class="setting-row">
              <label>Volume</label>
              <input class="volume-slider" type="range" min="0" max="100" value="72" />
            </div>
            <div class="setting-row">
              <label>Brightness</label>
              <input class="brightness-slider" type="range" min="0" max="100" value="78" />
            </div>
          </section>
          <section class="settings-page" data-page="bluetooth">
            <div class="settings-overview">
              <div>
                <p class="eyebrow">Devices</p>
                <h4>Bluetooth</h4>
              </div>
              <span class="summary-pill">3 connected</span>
            </div>
            <div class="settings-card-list">
              <div class="settings-card active-card"><span>AirPods Pro</span><span>Connected</span></div>
              <div class="settings-card"><span>Surface Pen</span><span>Available</span></div>
              <div class="settings-card"><span>Keyboard</span><span>Paired</span></div>
            </div>
          </section>
          <section class="settings-page" data-page="network">
            <div class="settings-overview">
              <div>
                <p class="eyebrow">Connection</p>
                <h4>Network</h4>
              </div>
              <span class="summary-pill">Wi‑Fi 6</span>
            </div>
            <div class="network-status">
              <div class="settings-card"><span>Ethernet</span><span>Connected</span></div>
              <div class="settings-card"><span>Wi‑Fi</span><span>Strong</span></div>
              <div class="settings-card"><span>VPN</span><span>Secure</span></div>
            </div>
          </section>
          <section class="settings-page" data-page="personalization">
            <div class="settings-overview">
              <div>
                <p class="eyebrow">Look</p>
                <h4>Personalization</h4>
              </div>
              <span class="summary-pill">Aero theme</span>
            </div>
            <div class="theme-row">
              <button class="theme-pill active" data-theme="glow">Glow</button>
              <button class="theme-pill" data-theme="dark">Dark</button>
              <button class="theme-pill" data-theme="light">Light</button>
            </div>
          </section>
        </div>
      </div>
    `,
  },
  terminal: {
    title: 'Terminal',
    iconClass: 'icon-terminal',
    width: 640,
    height: 420,
    content: `
      <div class="terminal-panel">
        <pre>Microsoft Windows 12 Simulator
Build 26000.1
> welcome --glass
Liquid glass interface ready
> run demo
All systems nominal</pre>
      </div>
    `,
  },
  notes: {
    title: 'Notes',
    iconClass: 'icon-notes',
    width: 520,
    height: 380,
    content: `
      <div class="notes-panel">
        <textarea class="notes-editor">Welcome to Windows 12.

A polished glass interface with animated depth.
</textarea>
      </div>
    `,
  },
  music: {
    title: 'Music',
    iconClass: 'icon-music',
    width: 520,
    height: 360,
    content: `
      <div class="music-panel">
        <div class="music-card">
          <p class="eyebrow">Now Playing</p>
          <h4>Midnight Bloom</h4>
          <div class="music-controls">
            <button>⏮</button>
            <button>▶</button>
            <button>⏭</button>
          </div>
        </div>
      </div>
    `,
  },
};

let zIndex = 5;
let windowIdCounter = 1;
let dragState = null;
let resizeState = null;

function updateClock() {
  const now = new Date();
  clockEl.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function setActiveWindow(windowEl) {
  document.querySelectorAll('.window').forEach((el) => el.classList.remove('active'));
  windowEl.classList.add('active');
  windowEl.style.zIndex = zIndex++;
}

function createWindow(appKey) {
  const app = appDefinitions[appKey];
  if (!app) return;

  const existing = windowLayer.querySelector(`[data-app-key="${appKey}"]`);
  if (existing) {
    setActiveWindow(existing);
    existing.style.display = 'block';
    return;
  }

  const id = `window-${windowIdCounter++}`;
  const windowEl = document.createElement('section');
  windowEl.className = 'window';
  windowEl.dataset.windowId = id;
  windowEl.dataset.appKey = appKey;
  windowEl.style.left = `${Math.random() * 120 + 80}px`;
  windowEl.style.top = `${Math.random() * 80 + 40}px`;
  windowEl.style.width = `${app.width}px`;
  windowEl.style.height = `${app.height}px`;

  windowEl.innerHTML = `
    <div class="window-header">
      <div class="window-controls">
        <button class="close" data-action="close"></button>
        <button class="minimize" data-action="minimize"></button>
        <button class="maximize" data-action="maximize"></button>
      </div>
      <span class="window-title">
        <span class="window-title-icon ${app.iconClass}"></span>
        <span>${app.title}</span>
      </span>
      <div style="width: 56px;"></div>
    </div>
    <div class="window-content">${app.content}</div>
    <div class="resize-handle"></div>
  `;

  windowLayer.appendChild(windowEl);
  makeDraggable(windowEl);
  makeResizable(windowEl);
  setActiveWindow(windowEl);

  const taskbarItem = document.querySelector(`.taskbar-item[data-app="${appKey}"]`);
  if (taskbarItem) {
    taskbarItem.classList.add('active');
  }

  windowEl.querySelectorAll('[data-action]').forEach((button) => {
    button.addEventListener('click', (e) => {
      e.stopPropagation();
      const action = button.dataset.action;
      if (action === 'close') {
        windowEl.remove();
        if (taskbarItem) taskbarItem.classList.remove('active');
      } else if (action === 'minimize') {
        windowEl.style.display = 'none';
        if (taskbarItem) taskbarItem.classList.remove('active');
      } else if (action === 'maximize') {
        const isMax = windowEl.dataset.maximized === 'true';
        if (isMax) {
          Object.assign(windowEl.style, {
            width: `${app.width}px`,
            height: `${app.height}px`,
            left: `${Math.random() * 120 + 80}px`,
            top: `${Math.random() * 80 + 40}px`,
          });
          delete windowEl.dataset.maximized;
        } else {
          windowEl.dataset.maximized = 'true';
          windowEl.style.left = '0';
          windowEl.style.top = '0';
          windowEl.style.width = '100vw';
          windowEl.style.height = 'calc(100vh - 82px)';
        }
      }
    });
  });
}

function updateSettingsUI(targetWindow) {
  const summaryPill = targetWindow?.querySelector('.summary-pill');
  const transparencySwitch = targetWindow?.querySelector('[data-setting="transparency"]');
  const volumeSlider = targetWindow?.querySelector('.volume-slider');
  const brightnessSlider = targetWindow?.querySelector('.brightness-slider');

  if (summaryPill && transparencySwitch && volumeSlider && brightnessSlider) {
    const isOn = transparencySwitch.classList.contains('on');
    summaryPill.textContent = `Glass mode: ${isOn ? 'On' : 'Off'}`;
    const brightness = 0.78 + Number(brightnessSlider.value) / 100 * 0.22;
    const opacity = 0.6 + Number(volumeSlider.value) / 100 * 0.4;
    document.documentElement.style.setProperty('--wallpaper-brightness', brightness.toFixed(2));
    document.documentElement.style.setProperty('--glass-opacity', opacity.toFixed(2));
  }
}

function applyTheme(themeName) {
  const preset = themePresets[themeName] || themePresets.glow;
  document.documentElement.style.setProperty('--wallpaper-top', preset.top);
  document.documentElement.style.setProperty('--wallpaper-mid', preset.mid);
  document.documentElement.style.setProperty('--wallpaper-bottom', preset.bottom);
  document.documentElement.style.setProperty('--wallpaper-accent-1', preset.accent1);
  document.documentElement.style.setProperty('--wallpaper-accent-2', preset.accent2);
  document.documentElement.style.setProperty('--wallpaper-accent-3', preset.accent3);

  document.querySelectorAll('.theme-pill').forEach((pill) => {
    pill.classList.toggle('active', pill.dataset.theme === themeName);
  });
}

function showSettingsPage(targetWindow, pageKey) {
  if (!targetWindow) return;

  targetWindow.querySelectorAll('.side-nav button').forEach((button) => {
    button.classList.toggle('active', button.dataset.settingsPage === pageKey);
  });

  targetWindow.querySelectorAll('.settings-page').forEach((page) => {
    page.classList.toggle('active', page.dataset.page === pageKey);
  });
}

function makeDraggable(el) {
  const header = el.querySelector('.window-header');

  header.addEventListener('pointerdown', (event) => {
    if (event.target.dataset.action || el.dataset.maximized === 'true') return;
    dragState = {
      el,
      offsetX: event.clientX - el.getBoundingClientRect().left,
      offsetY: event.clientY - el.getBoundingClientRect().top,
    };
    setActiveWindow(el);
    header.setPointerCapture(event.pointerId);
  });
}

function makeResizable(el) {
  const handle = el.querySelector('.resize-handle');

  handle.addEventListener('pointerdown', (event) => {
    event.stopPropagation();
    resizeState = {
      el,
      startX: event.clientX,
      startY: event.clientY,
      startWidth: el.offsetWidth,
      startHeight: el.offsetHeight,
    };
    setActiveWindow(el);
    handle.setPointerCapture(event.pointerId);
  });
}

document.addEventListener('pointermove', (event) => {
  if (dragState) {
    const { el, offsetX, offsetY } = dragState;
    const maxX = window.innerWidth - el.offsetWidth;
    const maxY = window.innerHeight - el.offsetHeight - 82;
    const x = Math.max(0, Math.min(maxX, event.clientX - offsetX));
    const y = Math.max(0, Math.min(maxY, event.clientY - offsetY));
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
  }

  if (resizeState) {
    const { el, startX, startY, startWidth, startHeight } = resizeState;
    const nextWidth = Math.max(360, startWidth + (event.clientX - startX));
    const nextHeight = Math.max(240, startHeight + (event.clientY - startY));
    el.style.width = `${nextWidth}px`;
    el.style.height = `${nextHeight}px`;
  }
});

document.addEventListener('pointerup', () => {
  dragState = null;
  resizeState = null;
});

document.addEventListener('click', (event) => {
  const sideButton = event.target.closest('.side-nav button');
  if (sideButton) {
    event.stopPropagation();
    const targetWindow = sideButton.closest('.window');
    showSettingsPage(targetWindow, sideButton.dataset.settingsPage);
  }

  const themeButton = event.target.closest('.theme-pill');
  if (themeButton) {
    event.stopPropagation();
    applyTheme(themeButton.dataset.theme);
  }

  const switchButton = event.target.closest('.switch');
  if (switchButton) {
    switchButton.classList.toggle('on');
    const targetWindow = switchButton.closest('.window');
    updateSettingsUI(targetWindow);
  }
});

document.addEventListener('input', (event) => {
  if (event.target.matches('.volume-slider, .brightness-slider')) {
    const targetWindow = event.target.closest('.window');
    updateSettingsUI(targetWindow);
  }
});

startButton.addEventListener('click', () => {
  startMenu.classList.toggle('hidden');
});

document.addEventListener('click', (event) => {
  if (!startMenu.contains(event.target) && !startButton.contains(event.target)) {
    startMenu.classList.add('hidden');
  }
});

document.querySelectorAll('[data-app]').forEach((el) => {
  el.addEventListener('click', () => {
    const appKey = el.dataset.app;
    if (appKey && appDefinitions[appKey]) {
      createWindow(appKey);
      startMenu.classList.add('hidden');
    }
  });
});

applyTheme('glow');
updateClock();
setInterval(updateClock, 1000);
