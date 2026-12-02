export type VLibrasActionStatus = 'opening' | 'translating' | 'unavailable';

interface VLibrasPlayerApi {
  readonly translate?: (text: string) => void;
  readonly play?: () => void;
}

interface VLibrasPluginApi {
  readonly translate?: (text: string) => void;
  readonly play?: () => void;
  readonly player?: VLibrasPlayerApi;
}

interface VLibrasWidgetApi {
  readonly translate?: (text: string) => void;
  readonly play?: () => void;
  readonly player?: VLibrasPlayerApi;
  readonly plugin?: VLibrasPluginApi;
}

declare global {
  interface Window {
    vlibras?: VLibrasWidgetApi;
  }
}

const POLL_INTERVAL_MS = 300;
const READY_SETTLE_DELAY_MS = 600;
const MAX_WAIT_TIME_MS = 8000;

let activeRequestId = 0;
let pendingTimerId: number | null = null;

function clearPendingTrigger(): void {
  if (pendingTimerId !== null) {
    window.clearTimeout(pendingTimerId);
    pendingTimerId = null;
  }
}

function getAccessButton(): HTMLElement | null {
  const element = document.querySelector('[vw-access-button]');
  return element instanceof HTMLElement ? element : null;
}

function getPluginWrapper(): HTMLElement | null {
  const element = document.querySelector('[vw-plugin-wrapper]');
  return element instanceof HTMLElement ? element : null;
}

export function isVLibrasOpen(): boolean {
  const wrapper = getPluginWrapper();
  return wrapper !== null && wrapper.classList.contains('active');
}

export function isVLibrasPlayerReady(): boolean {
  const wrapper = getPluginWrapper();
  if (!wrapper || !wrapper.classList.contains('active')) {
    return false;
  }

  const canvas = wrapper.querySelector('canvas');
  if (!(canvas instanceof HTMLCanvasElement)) {
    return false;
  }

  // Wait until VLibras finishes hiding its Unity loading overlay if present
  const loadingOverlay = wrapper.querySelector('[class*="loading"]');
  if (loadingOverlay instanceof HTMLElement) {
    const style = window.getComputedStyle(loadingOverlay);
    if (style.display !== 'none' && style.visibility !== 'hidden' && style.opacity !== '0') {
      return false;
    }
  }

  return true;
}

function dispatchBridgeClick(cleanText: string): void {
  const existing = document.getElementById('vlibras-text-bridge');
  let helperElement: HTMLParagraphElement;

  if (existing instanceof HTMLParagraphElement) {
    helperElement = existing;
  } else {
    if (existing) {
      existing.remove();
    }

    helperElement = document.createElement('p');
    helperElement.id = 'vlibras-text-bridge';
    helperElement.className = 'vlibras-bridge';
    helperElement.setAttribute('translate', 'yes');
    helperElement.setAttribute('aria-hidden', 'true');
    document.body.appendChild(helperElement);
  }

  // Populate only the clean sign phrase so VLibras never reads badges or descriptions
  helperElement.textContent = cleanText;

  const clickEvent = new MouseEvent('click', {
    bubbles: true,
    cancelable: true,
    view: window,
  });

  helperElement.dispatchEvent(clickEvent);
}

export function preventVLibrasClickCapture(element: HTMLElement): void {
  element.setAttribute('translate', 'no');
  element.addEventListener('click', (event: MouseEvent) => {
    event.stopPropagation();
  });
}

function invokeWidgetTranslateApi(cleanText: string): boolean {
  const widget = window.vlibras;
  if (!widget) {
    return false;
  }

  if (typeof widget.translate === 'function') {
    widget.translate(cleanText);
    return true;
  }

  if (typeof widget.player?.translate === 'function') {
    widget.player.translate(cleanText);
    return true;
  }

  if (typeof widget.plugin?.translate === 'function') {
    widget.plugin.translate(cleanText);
    return true;
  }

  if (typeof widget.plugin?.player?.translate === 'function') {
    widget.plugin.player.translate(cleanText);
    return true;
  }

  return false;
}

export function translateInVLibras(text: string): void {
  const cleanText = text.trim();
  if (!cleanText) {
    return;
  }

  const calledApi = invokeWidgetTranslateApi(cleanText);
  if (!calledApi) {
    dispatchBridgeClick(cleanText);
  }
}

export function translateIfVLibrasOpen(text: string): boolean {
  if (!isVLibrasOpen()) {
    return false;
  }

  translateInVLibras(text);
  return true;
}

export function cancelPendingVLibrasTranslation(): void {
  activeRequestId += 1;
  clearPendingTrigger();
}

export function openAndTranslateInVLibras(
  text: string,
  onStatusChange?: (status: VLibrasActionStatus) => void
): void {
  const cleanText = text.trim();
  if (!cleanText) {
    return;
  }

  activeRequestId += 1;
  const currentRequestId = activeRequestId;
  clearPendingTrigger();

  if (isVLibrasPlayerReady()) {
    onStatusChange?.('translating');
    translateInVLibras(cleanText);
    return;
  }

  const accessButton = getAccessButton();
  if (!accessButton) {
    onStatusChange?.('unavailable');
    return;
  }

  if (!isVLibrasOpen()) {
    accessButton.click();
  }

  onStatusChange?.('opening');

  const startedAt = Date.now();

  const waitUntilReady = (): void => {
    if (currentRequestId !== activeRequestId) {
      return;
    }

    const elapsed = Date.now() - startedAt;

    if (isVLibrasPlayerReady()) {
      pendingTimerId = window.setTimeout(() => {
        if (currentRequestId !== activeRequestId) {
          return;
        }
        pendingTimerId = null;
        onStatusChange?.('translating');
        translateInVLibras(cleanText);
      }, READY_SETTLE_DELAY_MS);
      return;
    }

    if (elapsed >= MAX_WAIT_TIME_MS) {
      pendingTimerId = null;
      onStatusChange?.('translating');
      translateInVLibras(cleanText);
      return;
    }

    pendingTimerId = window.setTimeout(waitUntilReady, POLL_INTERVAL_MS);
  };

  pendingTimerId = window.setTimeout(waitUntilReady, POLL_INTERVAL_MS);
}
