import type { SignItem } from './types.js';

export const GREETINGS_SIGNS: readonly SignItem[] = [
  {
    id: 'oi',
    category: 'greetings',
    label: 'Oi / Olá',
    vlibrasText: 'Oi',
    mediaSrc: './assets/greetings/oi.png',
    mediaStatus: 'placeholder',
    placeholderIcon: 'wave-hello',
    altText:
      'Sinal de "Oi / Olá" em Libras: mão em configuração "I" girando o punho em pequeno arco para fora ou mão aberta acenando lateralmente.',
    movementDescription:
      'Mão em configuração "I" (dedo mínimo levantado) fazendo um pequeno giro para fora, ou mão aberta acenando suavemente de um lado para o outro.',
  },
  {
    id: 'tudo-bem',
    category: 'greetings',
    label: 'Tudo bem?',
    vlibrasText: 'Tudo bem',
    mediaSrc: './assets/greetings/tudo-bem.png',
    mediaStatus: 'placeholder',
    placeholderIcon: 'thumbs-up',
    altText:
      'Sinal de "Tudo bem?" em Libras: dedos unidos tocando próximo à boca e avançando em sinal de positivo com expressão interrogativa.',
    movementDescription:
      'Toque os dedos unidos próximo à boca ou queixo e leve a mão para frente formando o sinal de positivo, com as sobrancelhas levantadas.',
  },
  {
    id: 'bom-dia',
    category: 'greetings',
    label: 'Bom dia',
    vlibrasText: 'Bom dia',
    mediaSrc: './assets/greetings/bom-dia.png',
    mediaStatus: 'placeholder',
    placeholderIcon: 'sun-rise',
    altText:
      'Sinal de "Bom dia" em Libras: dedos unidos tocando a boca e abrindo para frente, seguido da mão em "D" descrevendo um arco lateral.',
    movementDescription:
      'Faça "Bom" (dedos unidos junto à boca abrindo para frente) seguido de "Dia" (mão em configuração "D" descrevendo um arco lateral).',
  },
  {
    id: 'boa-tarde',
    category: 'greetings',
    label: 'Boa tarde',
    vlibrasText: 'Boa tarde',
    mediaSrc: './assets/greetings/boa-tarde.png',
    mediaStatus: 'placeholder',
    placeholderIcon: 'sun-set',
    altText:
      'Sinal de "Boa tarde" em Libras: sinal de "Bom" junto à boca, seguido da mão aberta com a palma para baixo descendo em arco.',
    movementDescription:
      'Faça "Bom" na altura da boca e, em seguida, desça a mão aberta em arco suave à frente do corpo com a palma voltada para baixo.',
  },
  {
    id: 'boa-noite',
    category: 'greetings',
    label: 'Boa noite',
    vlibrasText: 'Boa noite',
    mediaSrc: './assets/greetings/boa-noite.png',
    mediaStatus: 'placeholder',
    placeholderIcon: 'moon-stars',
    altText:
      'Sinal de "Boa noite" em Libras: sinal de "Bom" seguido de uma mão curva passando sobre o dorso da outra em movimento descendente.',
    movementDescription:
      'Faça "Bom" e, em seguida, passe uma mão levemente curvada sobre o dorso da outra em movimento para baixo, representando o pôr do sol.',
  },
  {
    id: 'obrigado',
    category: 'greetings',
    label: 'Obrigado(a)',
    vlibrasText: 'Agradecer',
    mediaSrc: './assets/greetings/obrigado.png',
    mediaStatus: 'placeholder',
    placeholderIcon: 'gratitude',
    altText:
      'Sinal de "Obrigado(a)" em Libras: mão aberta com dedos unidos tocando a testa e movendo-se suavemente para frente e para baixo.',
    movementDescription:
      'Toque a testa com os dedos unidos da mão aberta e mova a mão suavemente para frente e para baixo em direção ao interlocutor.',
  },
  {
    id: 'por-favor',
    category: 'greetings',
    label: 'Por favor',
    vlibrasText: 'Por favor',
    mediaSrc: './assets/greetings/por-favor.png',
    mediaStatus: 'placeholder',
    placeholderIcon: 'joined-hands',
    altText:
      'Sinal de "Por favor" em Libras: palmas das mãos unidas à frente do peito em leve movimento para frente com expressão gentil.',
    movementDescription:
      'Una as palmas das mãos à frente do peito fazendo um leve movimento para frente, acompanhado de expressão facial amigável.',
  },
  {
    id: 'ate-logo',
    category: 'greetings',
    label: 'Até logo / Tchau',
    vlibrasText: 'Tchau',
    mediaSrc: './assets/greetings/ate-logo.png',
    mediaStatus: 'placeholder',
    placeholderIcon: 'farewell',
    altText:
      'Sinal de "Até logo / Tchau" em Libras: mão aberta voltada para frente na altura do ombro balançando suavemente.',
    movementDescription:
      'Erga a mão aberta com a palma voltada para frente na altura do ombro e balance suavemente de um lado para o outro em gesto de despedida.',
  },
  {
    id: 'desculpa',
    category: 'greetings',
    label: 'Desculpa / Com licença',
    vlibrasText: 'Desculpa',
    mediaSrc: './assets/greetings/desculpa.png',
    mediaStatus: 'placeholder',
    placeholderIcon: 'apology',
    altText:
      'Sinal de "Desculpa / Com licença" em Libras: mão em configuração "Y" encostando o polegar próximo ao queixo em leve movimento circular.',
    movementDescription:
      'Com a mão em configuração "Y" (polegar e dedo mínimo estendidos), encoste o polegar próximo ao queixo em leve movimento circular, com expressão facial de respeito.',
  },
  {
    id: 'prazer-em-conhecer',
    category: 'greetings',
    label: 'Prazer em conhecer',
    vlibrasText: 'Prazer em conhecer',
    mediaSrc: './assets/greetings/prazer-em-conhecer.png',
    mediaStatus: 'placeholder',
    placeholderIcon: 'handshake',
    altText:
      'Sinal de "Prazer em conhecer" em Libras: mão aberta em movimentos circulares suaves sobre o peito seguido pelos dedos unidos tocando o queixo.',
    movementDescription:
      'Faça "Prazer" deslizando a mão aberta em pequenos círculos sobre o peito com sorriso, seguido de "Conhecer" tocando os dedos unidos próximo ao queixo.',
  },
  {
    id: 'de-nada',
    category: 'greetings',
    label: 'De nada',
    vlibrasText: 'De nada',
    mediaSrc: './assets/greetings/de-nada.png',
    mediaStatus: 'placeholder',
    placeholderIcon: 'welcome-smile',
    altText:
      'Sinal de "De nada" em Libras: mão aberta próximo ao peito movendo-se suavemente para fora em gesto acolhedor.',
    movementDescription:
      'Com a mão aberta à frente do peito, faça um movimento leve e receptivo para fora, acompanhado de expressão facial simpática.',
  },
  {
    id: 'ate-amanha',
    category: 'greetings',
    label: 'Até amanhã',
    vlibrasText: 'Até amanhã',
    mediaSrc: './assets/greetings/ate-amanha.png',
    mediaStatus: 'placeholder',
    placeholderIcon: 'calendar-tomorrow',
    altText:
      'Sinal de "Até amanhã" em Libras: sinal de "Até" seguido pela mão tocando a lateral da testa e girando para frente, indicando o dia seguinte.',
    movementDescription:
      'Faça "Até" (indicadores se encontrando) seguido de "Amanhã", tocando a lateral da testa com o dedo médio e girando a mão suavemente para frente.',
  },
];
