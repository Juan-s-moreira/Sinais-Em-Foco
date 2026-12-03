function getAccessButton() {
    const element = document.querySelector('[vw-access-button]');
    return element instanceof HTMLElement ? element : null;
}
function getPluginWrapper() {
    const element = document.querySelector('[vw-plugin-wrapper]');
    return element instanceof HTMLElement ? element : null;
}
export function isVLibrasOpen() {
    const wrapper = getPluginWrapper();
    if (wrapper && wrapper.classList.contains('active')) {
        return true;
    }
    const accessButton = getAccessButton();
    return accessButton !== null && !accessButton.classList.contains('active');
}
export function openVLibrasIfClosed() {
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
//# sourceMappingURL=vlibras.js.map