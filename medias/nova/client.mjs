// Production adapter for Ada Nova (Twin Stars V2, pinned 1c86763 Shadow DOM).
const key = Symbol.for('joytsing.nova.widget');
window[key]?.();
const controller = new AbortController();
const events = { signal: controller.signal };
const mobile = matchMedia('(max-width: 1023.98px)');
let cleanup = () => {};
let activeSlot;
let failedImports = 0;
function collapsed() {
  try { return localStorage.getItem('dragon-girl-widget:collapsed') === 'true'; }
  catch { return false; }
}

async function engine() {
  // Failed module fetches are cached by URL. Retry only after explicit input.
  const url = new URL('./dragon-girl.esm.js', import.meta.url);
  if (failedImports) url.searchParams.set('retry', String(failedImports));
  try { return (await import(url.href)).default; }
  catch (error) { failedImports++; throw error; }
}

function unmount() {
  cleanup();
  cleanup = () => {};
  activeSlot = undefined;
}

function mount() {
  const slot = document.querySelector('[data-nova-slot]');
  // Use the same persisted host in both layouts. Keep mobile focus order after the article.
  const dock = slot?.closest('.nova-dock');
  const parent = document.querySelector(mobile.matches ? '.chapter-shell' : '.chapter-left');
  if (dock && parent && dock.parentElement !== parent) parent.append(dock);
  if (slot && activeSlot === slot) return;
  unmount();
  if (!slot) return;
  activeSlot = slot;
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = '✦ 展开 Nova';
  button.style.cssText = 'color:inherit;background:transparent;border:1px solid #9283ce80;border-radius:2em;padding:6px 14px;cursor:pointer';
  slot.append(button);
  let alive = true, instance, busy = false, rafId = 0;
  const observer = new ResizeObserver(() => {
    if (instance) {
      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          rafId = 0;
          if (alive) resize();
        });
      }
    } else if (!mobile.matches && slot.clientWidth >= 150 && !collapsed()) void show(false);
  });
  function resize(force = false) {
    if (!instance) return;
    const width = Math.min(mobile.matches ? 150 : 220, Math.max(1, slot.clientWidth));
    if (!force && instance.options.width === width) return;
    instance.options.width = width;
    instance.stage.setSize(width);
  }
  async function show(explicit) {
    if (!alive || busy || instance) return;
    busy = true;
    button.disabled = true;
    try {
      const api = await engine();
      if (!alive || !slot.isConnected || api.getInstance() || (!explicit && (mobile.matches || collapsed()))) return;
      const w = instance = api.init({
        skin: 'twin-stars',
        assetBaseUrl: new URL('./', import.meta.url).href,
        position: 'left',
        sound: false,
        hideOnMobile: false,
        idleCycle: false,
        messages: { welcome: [] },
      });
      const style = document.createElement('style');
      style.textContent = `
        :host([data-pos]) { display:block; position:relative; inset:auto; z-index:auto; }
        .dg-root { align-items:center; }
        .dg-toolbar:not([hidden]) { position:relative; inset:auto !important; flex-direction:row;
          opacity:1; transform:none; pointer-events:auto; margin:4px 0; }
        .dg-bubble:not([hidden]), .dg-popover:not([hidden]) {
          position:absolute; left:50% !important; right:auto !important; translate:-50% 0;
          box-sizing:border-box; width:max-content; max-width:100%; z-index:2;
        }
        .dg-bubble:not([hidden]) { bottom:calc(100% + 4px); }
        .dg-popover:not([hidden]) { top:auto !important; bottom:calc(100% + 6px) !important; }
        .dg-popover:not([hidden]) {
          width:min(252px, calc(100vw - 32px)); max-width:none;
          grid-template-columns:repeat(4,minmax(0,1fr)); padding:5px;
        }
        .dg-exp-btn { padding:4px 2px; line-height:16px; }
        .dg-toolbar, .dg-popover, .dg-pill, .dg-bubble {
          background:var(--color-bg-muted); border-color:var(--color-border-default);
          color:var(--color-fg-default);
        }
        .dg-btn, .dg-exp-btn { color:var(--color-fg-default); }
        :is(.dg-btn, .dg-exp-btn, .dg-pill):is(:hover, :focus-visible) {
          background:var(--color-bg-default); color:var(--color-accent);
        }
        :is(.dg-btn, .dg-exp-btn, .dg-pill):focus-visible {
          outline:2px solid var(--color-accent);
        }
        @media (prefers-reduced-motion: reduce) {
          .dg-btn, .dg-exp-btn, .dg-pill, .dg-bubble, .dg-toolbar { transition:none; }
        }
        .dg-portrait-slot {
          pointer-events:none;
          -webkit-mask-image:linear-gradient(to bottom, #000 84%, transparent 100%);
          mask-image:linear-gradient(to bottom, #000 84%, transparent 100%);
        }
      `;
      w.shadow.append(style);
      slot.append(w.host);
      button.hidden = true;
      resize(true);
      await w.readyPromise;
      if (!alive) return;
      if (!w.stage.ready) throw new Error('portrait unavailable');
      if (explicit && w.isCollapsed()) w.setCollapsed(false);
      observer.observe(slot);
    } catch {
      if (alive) {
        if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
        observer.disconnect();
        instance?.destroy();
        instance = undefined;
        button.hidden = false;
        button.textContent = '重新加载 Nova';
      }
    } finally { busy = false; button.disabled = false; }
  }
  button.onclick = () => void show(true);
  observer.observe(slot);
  cleanup = () => {
    alive = false;
    if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
    observer.disconnect();
    button.remove();
    instance?.destroy();
  };
}
function refresh() { unmount(); mount(); }
window.addEventListener('pagehide', unmount, events);
window.addEventListener('pageshow', mount, events);
document.addEventListener('astro:page-load', mount, events);
mobile.addEventListener('change', refresh, events);
window[key] = () => { controller.abort(); unmount(); };
mount();
