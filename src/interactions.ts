import type { SignItem } from './types.js';

export const INTERACTIONS_SIGNS: readonly SignItem[] = [
  {
    id: 'posso-ajudar',
    category: 'interactions',
    label: 'Posso ajudar?',
    vlibrasText: 'Posso ajudar',
    mediaSrc: './assets/interactions/posso-ajudar.png',
    mediaStatus: 'placeholder',
    placeholderIcon: 'helping-hand',
    altText:
      'Sinal de "Posso ajudar?" em Libras: sinal de "Ajudar" direcionado para o interlocutor com expressão facial interrogativa.',
    movementDescription:
      'Apoie uma mão fechada com o polegar levantado sobre a palma aberta da outra mão e mova ambas juntas em direção à pessoa, com expressão interrogativa.',
  },
  {
    id: 'qual-seu-nome',
    category: 'interactions',
    label: 'Qual é o seu nome?',
    vlibrasText: 'Qual é o seu nome',
    mediaSrc: './assets/interactions/qual-seu-nome.png',
    mediaStatus: 'placeholder',
    placeholderIcon: 'name-question',
    altText:
      'Sinal de "Qual é o seu nome?" em Libras: aponte para a pessoa, faça o sinal de "Nome" com a mão em "U" em movimento lateral e use expressão interrogativa.',
    movementDescription:
      'Aponte para o interlocutor, faça "Nome" (mão em configuração "U" movendo-se da esquerda para a direita à frente do corpo) e erga as sobrancelhas em tom de pergunta.',
  },
  {
    id: 'meu-nome-e',
    category: 'interactions',
    label: 'Meu nome é...',
    vlibrasText: 'Meu nome é',
    mediaSrc: './assets/interactions/meu-nome-e.png',
    mediaStatus: 'placeholder',
    placeholderIcon: 'id-badge',
    altText:
      'Sinal de "Meu nome é..." em Libras: mão aberta tocando o peito seguida pelo sinal de "Nome" com a mão em "U" movendo-se lateralmente.',
    movementDescription:
      'Toque o peito com a mão aberta ("Meu"), faça "Nome" com a mão em "U" deslizando lateralmente e, em seguida, soletre seu nome usando o alfabeto manual.',
  },
  {
    id: 'voce-fala-libras',
    category: 'interactions',
    label: 'Você sabe Libras?',
    vlibrasText: 'Você sabe Libras',
    mediaSrc: './assets/interactions/voce-fala-libras.png',
    mediaStatus: 'placeholder',
    placeholderIcon: 'sign-language',
    altText:
      'Sinal de "Você sabe Libras?" em Libras: aponte para a pessoa, toque a lateral da testa para "Saber" e faça "Libras" com as mãos girando alternadamente.',
    movementDescription:
      'Aponte para o interlocutor, toque a lateral da testa com os dedos ("Saber") e faça "Libras" com as mãos abertas girando alternadamente à frente do corpo, com expressão de pergunta.',
  },
  {
    id: 'estou-aprendendo-libras',
    category: 'interactions',
    label: 'Estou aprendendo Libras',
    vlibrasText: 'Eu aprender Libras',
    mediaSrc: './assets/interactions/estou-aprendendo-libras.png',
    mediaStatus: 'placeholder',
    placeholderIcon: 'learning-book',
    altText:
      'Sinal de "Estou aprendendo Libras" em Libras: dedos abrindo e fechando em frente à testa para "Aprender" seguido pelo sinal de "Libras".',
    movementDescription:
      'Aponte para si ("Eu"), faça "Aprender" (mão em frente à testa abrindo e fechando os dedos duas vezes) e conclua com o sinal de "Libras".',
  },
  {
    id: 'pode-repetir',
    category: 'interactions',
    label: 'Pode repetir, por favor?',
    vlibrasText: 'Você repetir por favor',
    mediaSrc: './assets/interactions/pode-repetir.png',
    mediaStatus: 'placeholder',
    placeholderIcon: 'repeat-cycle',
    altText:
      'Sinal de "Pode repetir, por favor?" em Libras: dedos flexionados tocando a palma aberta da outra mão em arco para "Repetir" seguido de "Por favor".',
    movementDescription:
      'Faça "Repetir" (mão com dedos curvos descrevendo um arco até tocar a palma aberta da outra mão) seguido de "Por favor", com expressão facial interrogativa.',
  },
  {
    id: 'fale-mais-devagar',
    category: 'interactions',
    label: 'Mais devagar, por favor',
    vlibrasText: 'Calma por favor',
    mediaSrc: './assets/interactions/fale-mais-devagar.png',
    mediaStatus: 'placeholder',
    placeholderIcon: 'slow-pace',
    altText:
      'Sinal de "Mais devagar, por favor" em Libras: palma de uma mão deslizando lentamente sobre o dorso da outra em direção ao punho, seguido de "Por favor".',
    movementDescription:
      'Deslize a palma da mão dominante bem devagar sobre o dorso da outra mão, do dedo ao punho ("Devagar"), acompanhado de "Por favor".',
  },
  {
    id: 'nao-entendi',
    category: 'interactions',
    label: 'Não entendi',
    vlibrasText: 'Não entendi',
    mediaSrc: './assets/interactions/nao-entendi.png',
    mediaStatus: 'placeholder',
    placeholderIcon: 'confused-question',
    altText:
      'Sinal de "Não entendi" em Libras: indicador levantando próximo à testa acompanhado de movimento negativo da cabeça e expressão de dúvida.',
    movementDescription:
      'Faça o sinal de "Entender" (dedo indicador ou mão próximo à testa) acompanhado de leve balanço negativo da cabeça e sobrancelhas franzidas.',
  },
  {
    id: 'entendi',
    category: 'interactions',
    label: 'Entendi / Compreendi',
    vlibrasText: 'Eu entender',
    mediaSrc: './assets/interactions/entendi.png',
    mediaStatus: 'placeholder',
    placeholderIcon: 'lightbulb-check',
    altText:
      'Sinal de "Entendi / Compreendi" em Libras: dedo indicador se erguendo junto à lateral da testa com aceno afirmativo da cabeça.',
    movementDescription:
      'Com a mão fechada junto à lateral da testa, erga rapidamente o dedo indicador (ou abra a mão suavemente) acompanhado de aceno afirmativo da cabeça.',
  },
  {
    id: 'espere-um-pouco',
    category: 'interactions',
    label: 'Espere um momento, por favor',
    vlibrasText: 'Esperar pouco por favor',
    mediaSrc: './assets/interactions/espere-um-pouco.png',
    mediaStatus: 'placeholder',
    placeholderIcon: 'hourglass-wait',
    altText:
      'Sinal de "Espere um momento, por favor" em Libras: mãos abertas com palmas voltadas para cima movimentando os dedos suavemente, seguido de "Por favor".',
    movementDescription:
      'Posicione as mãos abertas à frente do corpo com as palmas voltadas para cima mexendo os dedos suavemente ("Esperar"), e finalize com "Por favor".',
  },
  {
    id: 'onde-fica',
    category: 'interactions',
    label: 'Onde fica...?',
    vlibrasText: 'Onde lugar',
    mediaSrc: './assets/interactions/onde-fica.png',
    mediaStatus: 'placeholder',
    placeholderIcon: 'map-pin',
    altText:
      'Sinal de "Onde fica...?" em Libras: dedo indicador apontado para cima balançando lateralmente ou mãos abertas girando com expressão interrogativa.',
    movementDescription:
      'Erga o dedo indicador (ou abra as duas mãos com palmas para cima) fazendo um leve movimento lateral de busca, com expressão facial interrogativa.',
  },
  {
    id: 'precisa-de-ajuda',
    category: 'interactions',
    label: 'Você precisa de ajuda?',
    vlibrasText: 'Você precisa de ajuda',
    mediaSrc: './assets/interactions/precisa-de-ajuda.png',
    mediaStatus: 'placeholder',
    placeholderIcon: 'lifebuoy-help',
    altText:
      'Sinal de "Você precisa de ajuda?" em Libras: aponte para a pessoa, faça "Precisar" e conclua com "Ajudar" direcionado ao interlocutor.',
    movementDescription:
      'Aponte para a pessoa ("Você"), faça "Precisar" (mãos com dedos curvados movendo-se brevemente para baixo) e finalize com "Ajudar" em direção a ela, em tom de pergunta.',
  },
];
