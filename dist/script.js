import { ALPHABET_SIGNS } from './alphabet.js';
import { SIGN_CATALOG } from './catalog.js';
import { isSignCategory } from './types.js';
import { cancelPendingVLibrasTranslation, openAndTranslateInVLibras, preventVLibrasClickCapture, translateIfVLibrasOpen, translateInVLibras, } from './vlibras.js';
const DEFAULT_COVER_SRC = './assets/capa.png';
const DEFAULT_COVER_ALT = 'Ilustração de capa do projeto Sinais Em Foco';
const ALPHABET_LOOKUP = new Map(ALPHABET_SIGNS.map((sign) => [sign.id.toLowerCase(), sign]));
const PLACEHOLDER_ICON_PATHS = {
    hand: '<path d="M18 11V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2" />' +
        '<path d="M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v6" />' +
        '<path d="M10 10.5V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v8" />' +
        '<path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />',
    'wave-hello': '<path d="M18 11V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2" />' +
        '<path d="M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v6" />' +
        '<path d="M10 10.5V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v8" />' +
        '<path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />' +
        '<path d="M3.5 6.5c1-1.4 2.3-2.4 3.8-2.8" />' +
        '<path d="M19.5 3.5c1.3.9 2.2 2 2.7 3.3" />',
    'thumbs-up': '<path d="M7 10v12" />' +
        '<path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" />',
    'sun-rise': '<path d="M12 2v8" />' +
        '<path d="m8 6 4-4 4 4" />' +
        '<path d="m4.93 10.93 1.41 1.41" />' +
        '<path d="M2 18h2" />' +
        '<path d="M20 18h2" />' +
        '<path d="m19.07 10.93-1.41 1.41" />' +
        '<path d="M22 22H2" />' +
        '<path d="M16 18a4 4 0 0 0-8 0" />',
    'sun-set': '<path d="M12 10V2" />' +
        '<path d="m8 6 4 4 4-4" />' +
        '<path d="m4.93 10.93 1.41 1.41" />' +
        '<path d="M2 18h2" />' +
        '<path d="M20 18h2" />' +
        '<path d="m19.07 10.93-1.41 1.41" />' +
        '<path d="M22 22H2" />' +
        '<path d="M16 18a4 4 0 0 0-8 0" />',
    'moon-stars': '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />' +
        '<path d="M19 3v4" />' +
        '<path d="M21 5h-4" />' +
        '<path d="M15 2v2" />' +
        '<path d="M16 3h-2" />',
    gratitude: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />' +
        '<path d="M12 8v4" />' +
        '<path d="M10 10h4" />',
    'joined-hands': '<path d="M11 19v-7.5a1.5 1.5 0 0 0-3 0V16" />' +
        '<path d="M13 19v-7.5a1.5 1.5 0 0 1 3 0V16" />' +
        '<path d="M8 14.5 5.5 17a2 2 0 0 0 0 2.83l1.17 1.17h4.33" />' +
        '<path d="M16 14.5 18.5 17a2 2 0 0 1 0 2.83L17.33 21H13" />' +
        '<path d="M12 3v3" />' +
        '<path d="m7.5 5 1.5 2" />' +
        '<path d="m16.5 5-1.5 2" />',
    farewell: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />' +
        '<polyline points="16 17 21 12 16 7" />' +
        '<line x1="21" y1="12" x2="9" y2="12" />',
    apology: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />' +
        '<path d="M9.5 9.5h.01" />' +
        '<path d="M14.5 9.5h.01" />' +
        '<path d="M9.5 13.5c.8-.7 1.6-1 2.5-1s1.7.3 2.5 1" />',
    handshake: '<path d="m11 17 2 2a1 1 0 1 0 3-3" />' +
        '<path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />' +
        '<path d="m21 3 1 11h-2" />' +
        '<path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" />' +
        '<path d="M3 4h8" />',
    'welcome-smile': '<circle cx="12" cy="12" r="9" />' +
        '<path d="M8.5 14.5c1 1.3 2.2 2 3.5 2s2.5-.7 3.5-2" />' +
        '<path d="M9 9.5h.01" />' +
        '<path d="M15 9.5h.01" />',
    'calendar-tomorrow': '<rect x="3" y="4" width="18" height="17" rx="2" />' +
        '<path d="M8 2v4" />' +
        '<path d="M16 2v4" />' +
        '<path d="M3 10h18" />' +
        '<path d="M9 15h6" />' +
        '<path d="m13 13 2 2-2 2" />',
    'helping-hand': '<path d="M11 14h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16" />' +
        '<path d="m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9" />' +
        '<path d="m2 15 6 6" />' +
        '<path d="M14 5V3" />' +
        '<path d="M11 6 9.5 4.5" />' +
        '<path d="M17 6l1.5-1.5" />',
    'name-question': '<circle cx="9" cy="8" r="3.5" />' +
        '<path d="M3 20a6 6 0 0 1 12 0" />' +
        '<path d="M17 7.5a2.5 2.5 0 0 1 4.5 1.5c0 1.5-2 2-2 3.5" />' +
        '<path d="M19.5 16h.01" />',
    'id-badge': '<rect x="3" y="5" width="18" height="14" rx="2" />' +
        '<circle cx="9" cy="11" r="2" />' +
        '<path d="M6.5 16a2.5 2.5 0 0 1 5 0" />' +
        '<path d="M14 10h4" />' +
        '<path d="M14 14h3" />',
    'sign-language': '<path d="M7 12V7a1.5 1.5 0 0 1 3 0v4" />' +
        '<path d="M10 11V5.5a1.5 1.5 0 0 1 3 0V11" />' +
        '<path d="M13 11V7a1.5 1.5 0 0 1 3 0v5a6 6 0 0 1-6 6H8.5A4.5 4.5 0 0 1 4 13.5V10a1.5 1.5 0 0 1 3 0" />' +
        '<path d="M19 6.5c1.2 1.2 2 2.8 2 4.5s-.8 3.3-2 4.5" />',
    'learning-book': '<path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H10a2 2 0 0 1 2 2v15a2 2 0 0 0-2-2H4.5A2.5 2.5 0 0 0 2 20.5Z" />' +
        '<path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H14a2 2 0 0 0-2 2v15a2 2 0 0 1 2-2h5.5a2.5 2.5 0 0 1 2.5 2.5Z" />',
    'repeat-cycle': '<path d="m17 2 4 4-4 4" />' +
        '<path d="M3 11V9a4 4 0 0 1 4-4h14" />' +
        '<path d="m7 22-4-4 4-4" />' +
        '<path d="M21 13v2a4 4 0 0 1-4 4H3" />',
    'slow-pace': '<circle cx="12" cy="13" r="8" />' +
        '<path d="M12 9v4l2.5 2.5" />' +
        '<path d="M9 2h6" />' +
        '<path d="M12 2v3" />',
    'confused-question': '<circle cx="12" cy="12" r="9" />' +
        '<path d="M9.5 9.5a2.5 2.5 0 0 1 4.8.9c0 1.6-2.3 2.1-2.3 3.6" />' +
        '<path d="M12 17h.01" />',
    'lightbulb-check': '<path d="M9 18h6" />' +
        '<path d="M10 21h4" />' +
        '<path d="M15 14c.2-1 .7-1.7 1.5-2.5a5.5 5.5 0 1 0-9 0c.8.8 1.3 1.5 1.5 2.5" />' +
        '<path d="m9.5 10.5 1.7 1.7 3.3-3.4" />',
    'hourglass-wait': '<path d="M6 2h12" />' +
        '<path d="M6 22h12" />' +
        '<path d="M7 2v4a5 5 0 0 0 5 5 5 5 0 0 0 5-5V2" />' +
        '<path d="M7 22v-4a5 5 0 0 1 5-5 5 5 0 0 1 5 5v4" />',
    'map-pin': '<path d="M20 10c0 5-8 11-8 11s-8-6-8-11a8 8 0 0 1 16 0Z" />' +
        '<circle cx="12" cy="10" r="3" />',
    'lifebuoy-help': '<circle cx="12" cy="12" r="9" />' +
        '<circle cx="12" cy="12" r="4" />' +
        '<path d="m5.6 5.6 3.5 3.5" />' +
        '<path d="m14.9 14.9 3.5 3.5" />' +
        '<path d="m18.4 5.6-3.5 3.5" />' +
        '<path d="m9.1 14.9-3.5 3.5" />',
};
function getElementByIdStrict(id, constructor) {
    const element = document.getElementById(id);
    return element instanceof constructor ? element : null;
}
function createPlaceholderVisual(sign) {
    const container = document.createElement('div');
    container.className = 'sign-placeholder';
    container.setAttribute('role', 'img');
    container.setAttribute('aria-label', sign.altText);
    container.setAttribute('translate', 'no');
    const badge = document.createElement('span');
    badge.className = 'sign-placeholder-badge';
    badge.setAttribute('translate', 'no');
    badge.textContent = 'Ilustração em breve';
    const iconWrapper = document.createElement('span');
    iconWrapper.className = 'sign-placeholder-icon';
    iconWrapper.setAttribute('aria-hidden', 'true');
    iconWrapper.innerHTML =
        '<svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">' +
            PLACEHOLDER_ICON_PATHS[sign.placeholderIcon] +
            '</svg>';
    const title = document.createElement('span');
    title.className = 'sign-placeholder-label';
    title.setAttribute('translate', 'no');
    title.textContent = sign.label;
    container.append(badge, iconWrapper, title);
    return container;
}
function createSignMediaElement(sign) {
    if (sign.mediaStatus === 'placeholder') {
        return createPlaceholderVisual(sign);
    }
    const image = document.createElement('img');
    image.src = sign.mediaSrc;
    image.alt = sign.altText;
    image.title = sign.altText;
    image.decoding = 'async';
    // Fall back to an accessible placeholder card if an asset fails to load
    image.addEventListener('error', () => {
        const parent = image.parentElement;
        if (parent) {
            parent.replaceChildren(createPlaceholderVisual(sign));
        }
    });
    return image;
}
function createAlphabetSignToken(character) {
    const matchedSign = ALPHABET_LOOKUP.get(character.toLowerCase());
    if (matchedSign) {
        const image = document.createElement('img');
        image.src = matchedSign.mediaSrc;
        image.alt = matchedSign.altText;
        image.title = matchedSign.altText;
        image.decoding = 'async';
        return image;
    }
    const invalidToken = document.createElement('span');
    invalidToken.className = 'invalid-char';
    invalidToken.textContent = character.toUpperCase();
    invalidToken.title = `O caractere "${character}" não possui tradução nesta aplicação.`;
    invalidToken.setAttribute('aria-label', `Caractere ${character} sem sinal correspondente`);
    return invalidToken;
}
function initializeSignExplorer() {
    const tabList = getElementByIdStrict('category-tabs', HTMLDivElement);
    const signsPanel = getElementByIdStrict('signs-panel', HTMLDivElement);
    const signsGrid = getElementByIdStrict('signs-grid', HTMLDivElement);
    const categoryHeading = getElementByIdStrict('category-heading', HTMLHeadingElement);
    const categoryDescription = getElementByIdStrict('category-description', HTMLParagraphElement);
    const vlibrasCategoryGuide = getElementByIdStrict('vlibras-category-guide', HTMLDivElement);
    const signPreview = getElementByIdStrict('sign-preview', HTMLElement);
    const signMediaContainer = getElementByIdStrict('sign-media', HTMLDivElement);
    const signCaptionTitle = getElementByIdStrict('sign-caption-title', HTMLHeadingElement);
    const signCaptionDescription = getElementByIdStrict('sign-caption-description', HTMLParagraphElement);
    const vlibrasActions = getElementByIdStrict('sign-vlibras-actions', HTMLDivElement);
    const vlibrasTriggerBtn = getElementByIdStrict('vlibras-trigger-btn', HTMLButtonElement);
    const vlibrasStatus = getElementByIdStrict('vlibras-status', HTMLParagraphElement);
    if (!tabList ||
        !signsPanel ||
        !signsGrid ||
        !categoryHeading ||
        !categoryDescription ||
        !signMediaContainer ||
        !signCaptionTitle ||
        !signCaptionDescription) {
        return;
    }
    // Prevent VLibras from reading helper notes, badges, or long descriptions when clicked
    if (vlibrasCategoryGuide) {
        preventVLibrasClickCapture(vlibrasCategoryGuide);
    }
    if (signPreview) {
        preventVLibrasClickCapture(signPreview);
    }
    const tabButtons = Array.from(tabList.querySelectorAll('[role="tab"]'));
    // Sync tab labels with the centralized catalog
    tabButtons.forEach((tab) => {
        const rawCategory = tab.dataset.category;
        if (rawCategory && isSignCategory(rawCategory)) {
            tab.textContent = SIGN_CATALOG[rawCategory].tabLabel;
        }
    });
    let activeCategory = 'alphabet';
    let activeSign = null;
    const setVLibrasButtonBusy = (isBusy) => {
        if (!vlibrasTriggerBtn) {
            return;
        }
        if (isBusy) {
            vlibrasTriggerBtn.setAttribute('aria-busy', 'true');
            vlibrasTriggerBtn.textContent = 'Abrindo VLibras...';
        }
        else {
            vlibrasTriggerBtn.removeAttribute('aria-busy');
            vlibrasTriggerBtn.textContent = 'Ver no VLibras';
        }
    };
    const applyVLibrasStatus = (sign, status) => {
        if (!vlibrasStatus) {
            return;
        }
        if (status === 'opening') {
            setVLibrasButtonBusy(true);
            vlibrasStatus.textContent = `Abrindo o avatar 3D do VLibras para mostrar "${sign.vlibrasText}"...`;
            return;
        }
        setVLibrasButtonBusy(false);
        if (status === 'translating') {
            vlibrasStatus.textContent = `Exibindo "${sign.vlibrasText}" no avatar 3D do VLibras.`;
            return;
        }
        vlibrasStatus.textContent =
            'O widget do VLibras ainda está carregando ou indisponível no momento.';
    };
    const updateVLibrasControls = (sign, translatedLive) => {
        if (!vlibrasActions || !vlibrasTriggerBtn || !vlibrasStatus) {
            return;
        }
        setVLibrasButtonBusy(false);
        if (!sign || !SIGN_CATALOG[sign.category].supportsVLibras) {
            vlibrasActions.hidden = true;
            vlibrasStatus.textContent = '';
            return;
        }
        vlibrasActions.hidden = false;
        vlibrasTriggerBtn.setAttribute('aria-label', `Abrir o avatar 3D do VLibras e ver a expressão ${sign.vlibrasText}`);
        vlibrasStatus.textContent = translatedLive
            ? `Exibindo "${sign.vlibrasText}" no avatar 3D do VLibras.`
            : `Clique em "Ver no VLibras" para abrir o avatar 3D e assistir ao sinal "${sign.vlibrasText}".`;
    };
    if (vlibrasTriggerBtn) {
        vlibrasTriggerBtn.addEventListener('click', (event) => {
            // Stop native button text ("Ver no VLibras") from bubbling to VLibras
            event.stopPropagation();
            if (!activeSign || !SIGN_CATALOG[activeSign.category].supportsVLibras) {
                return;
            }
            const selectedSign = activeSign;
            openAndTranslateInVLibras(selectedSign.vlibrasText, (status) => {
                if (activeSign?.id === selectedSign.id) {
                    applyVLibrasStatus(selectedSign, status);
                }
            });
        });
    }
    const renderDefaultPreview = (category) => {
        const config = SIGN_CATALOG[category];
        const coverImage = document.createElement('img');
        coverImage.src = DEFAULT_COVER_SRC;
        coverImage.alt = DEFAULT_COVER_ALT;
        signMediaContainer.replaceChildren(coverImage);
        signCaptionTitle.textContent = config.heading;
        signCaptionDescription.textContent = config.supportsVLibras
            ? 'Selecione uma expressão para ver a descrição do movimento e clique em "Ver no VLibras" para abrir o avatar 3D.'
            : config.description;
        updateVLibrasControls(null, false);
    };
    const renderSelectedSign = (sign) => {
        cancelPendingVLibrasTranslation();
        activeSign = sign;
        signMediaContainer.replaceChildren(createSignMediaElement(sign));
        signCaptionTitle.textContent =
            sign.category === 'alphabet' ? `Letra ${sign.label}` : sign.label;
        signCaptionDescription.textContent = sign.movementDescription;
        const gridButtons = signsGrid.querySelectorAll('.sign-btn');
        gridButtons.forEach((button) => {
            const isSelected = button.dataset.signId === sign.id;
            button.setAttribute('aria-pressed', String(isSelected));
            button.classList.toggle('is-active', isSelected);
        });
        if (SIGN_CATALOG[sign.category].supportsVLibras) {
            const translatedLive = translateIfVLibrasOpen(sign.vlibrasText);
            updateVLibrasControls(sign, translatedLive);
        }
        else {
            updateVLibrasControls(sign, false);
        }
        // Bring preview into view on stacked mobile layouts while respecting reduced motion
        if (signPreview && window.matchMedia('(max-width: 859px)').matches) {
            const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            signPreview.scrollIntoView({
                behavior: prefersReducedMotion ? 'auto' : 'smooth',
                block: 'nearest',
            });
        }
    };
    const renderCategory = (category) => {
        cancelPendingVLibrasTranslation();
        activeCategory = category;
        activeSign = null;
        const config = SIGN_CATALOG[category];
        categoryHeading.textContent = config.heading;
        categoryDescription.textContent = config.description;
        if (vlibrasCategoryGuide) {
            vlibrasCategoryGuide.hidden = !config.supportsVLibras;
        }
        tabButtons.forEach((tab) => {
            const isCurrent = tab.dataset.category === category;
            tab.setAttribute('aria-selected', String(isCurrent));
            tab.tabIndex = isCurrent ? 0 : -1;
            tab.classList.toggle('is-active', isCurrent);
            if (isCurrent && tab.id) {
                signsPanel.setAttribute('aria-labelledby', tab.id);
            }
        });
        signsGrid.className = `signs-grid signs-grid--${category}`;
        const fragment = document.createDocumentFragment();
        config.items.forEach((sign) => {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = `sign-btn sign-btn--${category}`;
            button.dataset.signId = sign.id;
            button.textContent = sign.label;
            button.setAttribute('translate', 'no');
            button.setAttribute('aria-pressed', 'false');
            button.setAttribute('aria-label', config.supportsVLibras
                ? `Ver sinal de ${sign.label} em Libras e assistir no VLibras`
                : `Ver sinal da letra ${sign.label} em Libras`);
            button.addEventListener('click', (event) => {
                // Prevent VLibras from capturing raw labels with slashes/parentheses
                event.stopPropagation();
                renderSelectedSign(sign);
            });
            fragment.appendChild(button);
        });
        signsGrid.replaceChildren(fragment);
        renderDefaultPreview(category);
    };
    tabButtons.forEach((tab, index) => {
        tab.addEventListener('click', (event) => {
            event.stopPropagation();
            const rawCategory = tab.dataset.category;
            if (rawCategory && isSignCategory(rawCategory) && rawCategory !== activeCategory) {
                renderCategory(rawCategory);
            }
        });
        // Implement WAI-ARIA arrow-key navigation across all category tabs
        tab.addEventListener('keydown', (event) => {
            let targetIndex = null;
            if (event.key === 'ArrowRight') {
                targetIndex = (index + 1) % tabButtons.length;
            }
            else if (event.key === 'ArrowLeft') {
                targetIndex = (index - 1 + tabButtons.length) % tabButtons.length;
            }
            else if (event.key === 'Home') {
                targetIndex = 0;
            }
            else if (event.key === 'End') {
                targetIndex = tabButtons.length - 1;
            }
            if (targetIndex === null) {
                return;
            }
            const targetTab = tabButtons[targetIndex];
            if (!targetTab) {
                return;
            }
            event.preventDefault();
            targetTab.focus();
            const rawCategory = targetTab.dataset.category;
            if (rawCategory && isSignCategory(rawCategory)) {
                renderCategory(rawCategory);
            }
        });
    });
    renderCategory('alphabet');
}
function initializeWordTranslator() {
    const wordInput = getElementByIdStrict('input-palavra', HTMLInputElement);
    const translateButton = getElementByIdStrict('mostrar-img', HTMLButtonElement);
    const wordOutput = getElementByIdStrict('img-palavra', HTMLDivElement);
    if (!wordInput || !translateButton || !wordOutput) {
        return;
    }
    const translateWord = () => {
        wordOutput.replaceChildren();
        const rawWord = wordInput.value;
        if (!rawWord.trim()) {
            return;
        }
        const fragment = document.createDocumentFragment();
        for (const character of rawWord.toLocaleLowerCase()) {
            if (character === ' ') {
                const space = document.createElement('span');
                space.className = 'word-space';
                space.setAttribute('aria-hidden', 'true');
                fragment.appendChild(space);
            }
            else {
                fragment.appendChild(createAlphabetSignToken(character));
            }
        }
        wordOutput.appendChild(fragment);
        translateInVLibras(rawWord);
    };
    translateButton.setAttribute('translate', 'no');
    translateButton.addEventListener('click', (event) => {
        event.stopPropagation();
        translateWord();
    });
    wordInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            translateWord();
        }
    });
    wordInput.addEventListener('input', () => {
        if (wordInput.value.trim() === '') {
            wordOutput.replaceChildren();
        }
    });
}
document.addEventListener('DOMContentLoaded', () => {
    initializeSignExplorer();
    initializeWordTranslator();
});
//# sourceMappingURL=script.js.map