import { ALPHABET_SIGNS } from './alphabet.js';
import { GREETINGS_SIGNS } from './greetings.js';
import { INTERACTIONS_SIGNS } from './interactions.js';
import type { SignCatalog, SignCategory } from './types.js';

export const SIGN_CATEGORY_ORDER: readonly SignCategory[] = [
  'alphabet',
  'greetings',
  'interactions',
];

export const SIGN_CATALOG: SignCatalog = {
  alphabet: {
    id: 'alphabet',
    tabLabel: 'Alfabeto',
    heading: 'Alfabeto em Libras',
    description: 'Selecione uma letra para visualizar o sinal correspondente.',
    supportsVLibras: false,
    items: ALPHABET_SIGNS,
  },
  greetings: {
    id: 'greetings',
    tabLabel: 'Saudações',
    heading: 'Saudações em Libras',
    description:
      'Selecione uma saudação para ver a descrição do movimento e traduzir no avatar 3D do VLibras.',
    supportsVLibras: true,
    items: GREETINGS_SIGNS,
  },
  interactions: {
    id: 'interactions',
    tabLabel: 'Interações',
    heading: 'Interações em Libras',
    description:
      'Selecione uma expressão do dia a dia para aprender o movimento e assistir no avatar 3D do VLibras.',
    supportsVLibras: true,
    items: INTERACTIONS_SIGNS,
  },
};
