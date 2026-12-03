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
  if (wrapper && wrapper.classList.contains('active')) {
    return true;
  }

  const accessButton = getAccessButton();
  return accessButton !== null && !accessButton.classList.contains('active');
}

export function openVLibrasIfClosed(): 'opened' | 'already-open' | 'unavailable' {
  if (isVLibrasOpen()) {
    return 'already-open';
  }

  const accessButton = getAccessButton();
  if (!accessButton) {
    return 'unavailable';
  }

  accessButton.click();
  return 'opened';
}
