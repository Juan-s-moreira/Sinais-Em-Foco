export type SignCategory = 'alphabet' | 'greetings' | 'interactions';

export type MediaStatus = 'ready' | 'placeholder';

export type PlaceholderIcon =
  | 'hand'
  | 'wave-hello'
  | 'thumbs-up'
  | 'sun-rise'
  | 'sun-set'
  | 'moon-stars'
  | 'gratitude'
  | 'joined-hands'
  | 'farewell'
  | 'apology'
  | 'handshake'
  | 'welcome-smile'
  | 'calendar-tomorrow'
  | 'helping-hand'
  | 'name-question'
  | 'id-badge'
  | 'sign-language'
  | 'learning-book'
  | 'repeat-cycle'
  | 'slow-pace'
  | 'confused-question'
  | 'lightbulb-check'
  | 'hourglass-wait'
  | 'map-pin'
  | 'lifebuoy-help';

export interface SignItem {
  readonly id: string;
  readonly category: SignCategory;
  readonly label: string;
  readonly vlibrasText: string;
  readonly mediaSrc: string;
  readonly mediaStatus: MediaStatus;
  readonly placeholderIcon: PlaceholderIcon;
  readonly altText: string;
  readonly movementDescription: string;
}

export interface SignCategoryConfig {
  readonly id: SignCategory;
  readonly tabLabel: string;
  readonly heading: string;
  readonly description: string;
  readonly supportsVLibras: boolean;
  readonly items: readonly SignItem[];
}

export type SignCatalog = Readonly<Record<SignCategory, SignCategoryConfig>>;

export function isSignCategory(value: string): value is SignCategory {
  return (
    value === 'alphabet' ||
    value === 'greetings' ||
    value === 'interactions'
  );
}
