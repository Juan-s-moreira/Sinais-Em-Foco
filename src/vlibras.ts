export type VLibrasOpenResult =
  | 'already-open'
  | 'opened'
  | 'needs-manual-open'
  | 'unavailable';

interface VLibrasWidgetApi {
  readonly url?: string;
}

interface VLibrasNamespace {
  readonly Widget: new (appUrl: string) => VLibrasWidgetApi;
}

declare global {
  interface Window {
    VLibras?: VLibrasNamespace;
    vlibras?: VLibrasWidgetApi;
  }
}

const OPEN_VERIFICATION_DELAY_MS = 150;

let openCheckTimerId: number | null = null;

function getAccessButton(): HTMLElement | null {
  const element = document.querySelector('[vw-access-button]');
  return element instanceof HTMLElement ? element : null;
}

function getPluginWrapper(): HTMLElement | null {
  const element = document.querySelector('[vw-plugin-wrapper]');
  return element instanceof HTMLElement ? element : null;
}

function getClickableAccessTarget(accessButton: HTMLElement): HTMLElement {
  const specificImage = accessButton.querySelector('img.access-button');
  if (specificImage instanceof HTMLElement) {
    return specificImage;
  }

  const anyImage = accessButton.querySelector('img');
  if (anyImage instanceof HTMLElement) {
    return anyImage;
  }

  return accessButton;
}

export function isVLibrasOpen(): boolean {
  const wrapper = getPluginWrapper();
  if (!wrapper || !wrapper.classList.contains('active')) {
    return false;
  }

  const style = window.getComputedStyle(wrapper);
  if (style.display === 'none' || style.visibility === 'hidden') {
    return false;
  }

  const rect = wrapper.getBoundingClientRect();
  return rect.width > 0 && rect.height > 0;
}

export function openVLibrasIfClosed(
  onResult: (result: VLibrasOpenResult) => void
): void {
  if (openCheckTimerId !== null) {
    window.clearTimeout(openCheckTimerId);
    openCheckTimerId = null;
  }

  if (isVLibrasOpen()) {
    onResult('already-open');
    return;
  }

  const accessButton = getAccessButton();
  if (!accessButton) {
    onResult('unavailable');
    return;
  }

  const clickableTarget = getClickableAccessTarget(accessButton);
  clickableTarget.click();

  if (!isVLibrasOpen()) {
    const clickEvent = new MouseEvent('click', {
      bubbles: true,
      cancelable: true,
      view: window,
    });
    clickableTarget.dispatchEvent(clickEvent);

    if (clickableTarget !== accessButton && !isVLibrasOpen()) {
      accessButton.click();
    }
  }

  // Verify on the next short tick whether VLibras actually opened the avatar panel
  openCheckTimerId = window.setTimeout(() => {
    openCheckTimerId = null;
    onResult(isVLibrasOpen() ? 'opened' : 'needs-manual-open');
  }, OPEN_VERIFICATION_DELAY_MS);
}
