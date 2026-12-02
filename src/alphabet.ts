import type { SignItem } from './types.js';

const ALPHABET_LETTERS = [
  'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm',
  'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z',
] as const;

export const ALPHABET_SIGNS: readonly SignItem[] = ALPHABET_LETTERS.map((letter) => {
  const upperLetter = letter.toUpperCase();

  return {
    id: letter,
    category: 'alphabet',
    label: upperLetter,
    vlibrasText: upperLetter,
    mediaSrc: `./assets/img-${letter}.png`,
    mediaStatus: 'ready',
    placeholderIcon: 'hand',
    altText: `Letra ${upperLetter} em Libras`,
    movementDescription: `Configuração de mão correspondente à letra ${upperLetter} no alfabeto manual em Libras.`,
  };
});
