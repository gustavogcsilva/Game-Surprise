import {
  BattleConfig,
  DialogueNode,
  InventoryItem,
  MapId,
  MapMetadata,
  MemoryEntry,
  NpcPlacement,
  PortalPlacement,
} from '../types/game';

/**
 * ============================================================================
 * ARQUIVO DE HISTÓRIA — "GLEICA & GUSTAVO: PARTE 1"
 * ============================================================================
 * Edite este arquivo livremente para ajustar diálogos, datas, nomes de locais,
 * itens, memórias do Álbum e textos da batalha sem precisar mexer no motor Phaser.
 *
 * NOTA DE CONTINUIDADE (DATAS 2010 / 2011):
 * - No Prólogo (Festa de São Sebastião em Bonito-PE), a festa acontece em janeiro.
 *   Ajuste `dateLabel` abaixo caso queira cravar Janeiro de 2010 ou Janeiro de 2011,
 *   mantendo a coerência com o São João (23 de junho) do Ato 1 e o período do noivado.
 * - Todas as referências de data estão centralizadas em `STORY_METADATA`,
 *   `MAP_METADATA` e `MEMORIES` logo abaixo.
 * ============================================================================
 */

export const STORY_METADATA = {
  gameTitle: 'Gleica & Gustavo',
  subtitle: 'Parte 1 — Dos 142 km até o "Sim"',
  continuityNote:
    'Nota de continuidade: Ajuste as datas de 2010/2011 em src/data/story.ts conforme a linha do tempo exata de vocês.',
  heroName: 'Gustavo',
  heroineName: 'Gleica',
  distanceKm: 142,
};

export const ITEMS: Record<string, InventoryItem> = {
  insignia_primeiro_olhar: {
    id: 'insignia_primeiro_olhar',
    name: 'Insígnia do Primeiro Olhar',
    badgeLabel: 'INSÍGNIA 01',
    description:
      'Um brilho guardado no meio da multidão do show de Zezé de Camargo & Luciano em Bonito-PE.',
    chapter: 'Prólogo',
    accentColor: '#f59e0b',
    iconType: 'eye',
  },
  promessa_142km: {
    id: 'promessa_142km',
    name: 'Promessa dos 142 km',
    badgeLabel: 'INSÍGNIA 02',
    description:
      'O "Eu vou!" que mudou tudo na noite de 23 de junho, ligando Bonito e Recife no coração.',
    chapter: 'Ato 1',
    accentColor: '#ef4444',
    iconType: 'promise',
  },
  sinal_namoro: {
    id: 'sinal_namoro',
    name: 'Sinal de Namoro',
    badgeLabel: 'INSÍGNIA 03',
    description:
      'Conquistado após vencer a Distância & Saudade entre ligações, SMS e recados no Orkut.',
    chapter: 'Ato 2',
    accentColor: '#3b82f6',
    iconType: 'signal',
  },
  chave_parte_2: {
    id: 'chave_parte_2',
    name: 'Chave da Parte 2',
    badgeLabel: 'RELÍQUIA',
    description:
      'O marco do noivado entre Recife e Bonito. Abre as portas da nossa próxima grande aventura.',
    chapter: 'Ato 3',
    accentColor: '#ec4899',
    iconType: 'key',
  },
};

export const MEMORIES: MemoryEntry[] = [
  {
    id: 'mem_01_bonito_show',
    number: '#001',
    title: 'O Primeiro Olhar em Bonito',
    dateLabel: 'Janeiro de 2010/2011 (ajustável)',
    location: 'Bonito (PE) — Festa de São Sebastião',
    chapter: 'Prólogo',
    summary:
      'No meio da multidão animada ao som de Zezé de Camargo & Luciano, Gustavo (17 anos, de aparelho e coração acelerado) cruzou o olhar com Gleica pela primeira vez. Mesmo perdendo o rastro dela na festa, aquela imagem ficou gravada.',
    quote:
      '"Foi só um instante no meio de tanta gente, mas o suficiente pra eu nunca mais esquecer."',
    portrait: 'gleica',
    photoPath: '/memories/fase1-bonito.jpg',
  },
  {
    id: 'mem_02_eu_vou',
    number: '#002',
    title: 'O "Eu Vou!" e a Noite de 23 de Junho',
    dateLabel: '23 de Junho de 2010/2011 (ajustável)',
    location: 'Rua da Vó & Praça do São João — Bonito (PE)',
    chapter: 'Ato 1',
    summary:
      'Na Rua da Vó, uma conversa despretensiosa virou destino com um espontâneo "Eu vou!". Depois de perguntar pelo primo Ricardo e se reencontrar na Praça do São João, a fogueira de 23 de junho selou a promessa dos 142 km.',
    quote:
      '"Entre o cheiro de milho assado e o forró na praça, a gente descobriu que não queria mais se despedir."',
    portrait: 'ricardo',
    photoPath: '/memories/fase2-saojoao.jpg',
  },
  {
    id: 'mem_03_torre_142km',
    number: '#003',
    title: '142 km de Ligação, SMS e Orkut',
    dateLabel: '2011 (ajustável)',
    location: 'Rota PE (142 km) & Torre de Comunicação',
    chapter: 'Ato 2',
    summary:
      'Os 142 km entre Recife e Bonito tentaram assustar, mas não venceram a saudade. Entre créditos de celular contados para SMS, ligações até tarde e scraps no Orkut, veio o pedido de namoro.',
    quote:
      '"A distância era de 142 km no mapa, mas cabia inteira numa mensagem de boa noite."',
    portrait: 'distancia',
    photoPath: '/memories/fase3-142km.jpg',
  },
  {
    id: 'mem_04_noivado',
    number: '#004',
    title: 'Recife ↔ Bonito e o Noivado',
    dateLabel: 'Capítulo Final da Parte 1',
    location: 'Recife (PE) ↔ Bonito (PE)',
    chapter: 'Ato 3',
    summary:
      'Vieram as visitas constantes na estrada, os reencontros com amigos de infância, os novos lugares descobertos juntos em Recife e a certeza de uma vida inteira: o nosso noivado.',
    quote:
      '"De um olhar perdido na festa até a nossa aliança: o começo da nossa eternidade."',
    portrait: 'gustavo',
    photoPath: '/memories/fase4-noivado.jpg',
  },
];

export const MAP_METADATA: Record<MapId, MapMetadata> = {
  prologo_bonito: {
    id: 'prologo_bonito',
    chapterLabel: 'PRÓLOGO',
    title: 'Bonito (PE) — Festa de São Sebastião',
    subtitle: 'Show de Zezé de Camargo & Luciano',
    dateLabel: 'Jan 2010/2011',
    objective: 'Curta a festa com seu grupo e aviste Gleica perto do palco.',
    requiredFlagForObjective: 'prologo_done',
    nextObjective: 'Siga pelo caminho norte para avançar ao Ato 1.',
    // Slot opcional para arquivo de áudio local (ex.: '/audio/e-o-amor.mp3').
    // Se vazio, toca o arranjo instrumental 32-bit em src/game/audio/prologueAudio.ts
    audioTrackUrl: '',
  },
  ato1_praca: {
    id: 'ato1_praca',
    chapterLabel: 'ATO 1',
    title: 'Rua da Vó & Praça do São João',
    subtitle: 'Noite de 23 de Junho',
    dateLabel: '23 Jun 2010/2011',
    objective: 'Pergunte pelo primo Ricardo e encontre Gleica na praça.',
    requiredFlagForObjective: 'ato1_done',
    nextObjective: 'Pegue a saída leste rumo à Rota PE (142 km).',
  },
  ato2_rota: {
    id: 'ato2_rota',
    chapterLabel: 'ATO 2',
    title: 'Rota PE (142 km) & Torre',
    subtitle: 'Entre Recife e Bonito',
    dateLabel: '2011',
    objective: 'Interaja com a Torre de Comunicação para enfrentar a Saudade.',
    requiredFlagForObjective: 'ato2_done',
    nextObjective: 'Atravesse a ponte ao norte rumo a Recife ↔ Bonito.',
  },
  ato3_recife: {
    id: 'ato3_recife',
    chapterLabel: 'ATO 3',
    title: 'Recife ↔ Bonito & Noivado',
    subtitle: 'Visitas, Amigos e o "Sim"',
    dateLabel: 'O Noivado',
    objective: 'Encontre Gleica no mirante para o marco do Noivado.',
    requiredFlagForObjective: 'ato3_done',
    nextObjective: 'Parabéns! Parte 1 concluída.',
  },
};

export const MAP_NPCS: Record<MapId, NpcPlacement[]> = {
  prologo_bonito: [
    {
      id: 'zeze_cantor',
      name: 'Zezé de Camargo',
      spriteKey: 'zeze',
      x: 9,
      y: 2,
      facing: 'down',
      dialogueId: 'prologo_palco',
    },
    {
      id: 'luciano_cantor',
      name: 'Luciano',
      spriteKey: 'luciano',
      x: 11,
      y: 2,
      facing: 'down',
      dialogueId: 'prologo_palco',
    },
    {
      id: 'gleica_festa',
      name: 'Gleica',
      spriteKey: 'gleica',
      x: 14,
      y: 6,
      facing: 'down',
      dialogueId: 'prologo_primeiro_olhar',
      hiddenIfFlag: 'prologo_done',
      indicator: '♥',
    },
    {
      id: 'amiga_gleica',
      name: 'Amiga da Gleica',
      spriteKey: 'amiga',
      x: 15,
      y: 6,
      facing: 'left',
      dialogueId: 'prologo_amiga_gleica',
    },
    {
      id: 'amigo_gustavo',
      name: 'Amigo do Gustavo',
      spriteKey: 'amigo',
      x: 7,
      y: 10,
      facing: 'right',
      dialogueId: 'prologo_amigo_gustavo',
      indicator: '?',
    },
    {
      id: 'ricardo_festa',
      name: 'Primo Ricardo',
      spriteKey: 'ricardo',
      x: 6,
      y: 10,
      facing: 'right',
      dialogueId: 'prologo_ricardo_festa',
    },
    {
      id: 'festeiro_1',
      name: 'Fã na Plateia',
      spriteKey: 'crowd',
      x: 8,
      y: 5,
      facing: 'up',
      dialogueId: 'prologo_festeiro',
    },
    {
      id: 'festeiro_2',
      name: 'Fã na Plateia',
      spriteKey: 'crowd',
      x: 11,
      y: 5,
      facing: 'up',
      dialogueId: 'prologo_festeiro',
    },
    {
      id: 'festeiro_3',
      name: 'Morador de Bonito',
      spriteKey: 'crowd',
      x: 5,
      y: 7,
      facing: 'right',
      dialogueId: 'prologo_festeiro',
    },
    {
      id: 'festeiro_4',
      name: 'Casal na Festa',
      spriteKey: 'crowd',
      x: 13,
      y: 9,
      facing: 'up',
      dialogueId: 'prologo_festeiro',
    },
  ],
  ato1_praca: [
    {
      id: 'vo_casa',
      name: 'Vó (Rua da Vó)',
      spriteKey: 'vo',
      x: 4,
      y: 10,
      facing: 'right',
      dialogueId: 'ato1_rua_da_vo',
      indicator: '?',
    },
    {
      id: 'ricardo_praca',
      name: 'Primo Ricardo',
      spriteKey: 'ricardo',
      x: 9,
      y: 8,
      facing: 'left',
      dialogueId: 'ato1_ricardo',
      indicator: '!',
    },
    {
      id: 'gleica_sao_joao',
      name: 'Gleica',
      spriteKey: 'gleica',
      x: 14,
      y: 5,
      facing: 'down',
      dialogueId: 'ato1_encontro_sao_joao',
      requiredFlag: 'falou_com_ricardo',
      hiddenIfFlag: 'ato1_done',
      indicator: '♥',
    },
  ],
  ato2_rota: [
    {
      id: 'placa_142km',
      name: 'Marco 142 km',
      spriteKey: 'sign',
      x: 6,
      y: 9,
      facing: 'down',
      dialogueId: 'ato2_placa_km',
    },
    {
      id: 'torre_comunicacao',
      name: 'Torre de Comunicação',
      spriteKey: 'tower',
      x: 10,
      y: 6,
      facing: 'down',
      dialogueId: 'ato2_torre_intro',
      hiddenIfFlag: 'ato2_done',
      indicator: '!',
    },
    {
      id: 'gleica_ligacao',
      name: 'Gleica (Pós-Ligação)',
      spriteKey: 'gleica',
      x: 10,
      y: 7,
      facing: 'down',
      dialogueId: 'ato2_pos_batalha',
      requiredFlag: 'ato2_done',
      indicator: '♥',
    },
  ],
  ato3_recife: [
    {
      id: 'ricardo_recife',
      name: 'Ricardo & Amigos',
      spriteKey: 'ricardo',
      x: 5,
      y: 9,
      facing: 'right',
      dialogueId: 'ato3_amigos',
    },
    {
      id: 'placa_recife',
      name: 'Placa Recife ↔ Bonito',
      spriteKey: 'sign',
      x: 14,
      y: 9,
      facing: 'down',
      dialogueId: 'ato3_lugares',
    },
    {
      id: 'gleica_noivado',
      name: 'Gleica',
      spriteKey: 'gleica',
      x: 10,
      y: 4,
      facing: 'down',
      dialogueId: 'ato3_noivado',
      indicator: '♥',
    },
  ],
};

export const MAP_PORTALS: Record<MapId, PortalPlacement[]> = {
  prologo_bonito: [
    {
      id: 'to_ato1',
      x: 10,
      y: 1,
      targetMap: 'ato1_praca',
      spawnX: 4,
      spawnY: 12,
      requiredFlag: 'prologo_done',
      lockedMessage:
        'A festa ainda está começando! Aproxime-se da garota perto do palco antes de seguir.',
      label: 'Rua da Vó',
    },
  ],
  ato1_praca: [
    {
      id: 'back_prologo',
      x: 4,
      y: 13,
      targetMap: 'prologo_bonito',
      spawnX: 10,
      spawnY: 2,
      label: 'Festa',
    },
    {
      id: 'to_ato2',
      x: 18,
      y: 7,
      targetMap: 'ato2_rota',
      spawnX: 2,
      spawnY: 7,
      requiredFlag: 'ato1_done',
      lockedMessage:
        'Converse com o primo Ricardo e encontre Gleica perto da fogueira de São João primeiro!',
      label: 'Rota 142km',
    },
  ],
  ato2_rota: [
    {
      id: 'back_ato1',
      x: 1,
      y: 7,
      targetMap: 'ato1_praca',
      spawnX: 17,
      spawnY: 7,
      label: 'Praça',
    },
    {
      id: 'to_ato3',
      x: 10,
      y: 1,
      targetMap: 'ato3_recife',
      spawnX: 10,
      spawnY: 12,
      requiredFlag: 'ato2_done',
      lockedMessage:
        'A Torre de Comunicação está piscando! Enfrente a Distância & Saudade antes de seguir.',
      label: 'Recife ↔ Bonito',
    },
  ],
  ato3_recife: [
    {
      id: 'back_ato2',
      x: 10,
      y: 13,
      targetMap: 'ato2_rota',
      spawnX: 10,
      spawnY: 2,
      label: 'Rota 142km',
    },
  ],
};

export const DIALOGUES: Record<string, DialogueNode> = {
  // ---------------- PRÓLOGO ----------------
  prologo_palco: {
    id: 'prologo_palco',
    lines: [
      {
        speaker: 'Zezé de Camargo & Luciano',
        portrait: 'zeze',
        text: '♪ É o amor, que mexe com minha cabeça e me deixa assim... ♪ Boa noite, Bonito (PE)!',
      },
      {
        speaker: 'Gustavo (17 anos)',
        portrait: 'gustavo',
        text: 'O palco tá lindo, as caixas de som vibrando e a roda-gigante girando ali no pátio!',
      },
    ],
  },
  prologo_amigo_gustavo: {
    id: 'prologo_amigo_gustavo',
    lines: [
      {
        speaker: 'Amigo do Gustavo',
        portrait: 'narrator',
        text: 'Cara, a rua de calçamento inteira lotou pra Festa de São Sebastião! Olha lá pra frente perto do palco!',
      },
      {
        speaker: 'Gustavo (17 anos)',
        portrait: 'gustavo',
        text: 'Tô vendo! Ajeitei o aparelho no sorriso... e espera aí, quem é aquela garota ali na frente?',
      },
    ],
  },
  prologo_ricardo_festa: {
    id: 'prologo_ricardo_festa',
    lines: [
      {
        speaker: 'Primo Ricardo',
        portrait: 'ricardo',
        text: 'Fala, primo! Bora curtir o show! Se a gente se perder na multidão, depois a gente se encontra em Bonito!',
      },
    ],
  },
  prologo_amiga_gleica: {
    id: 'prologo_amiga_gleica',
    lines: [
      {
        speaker: 'Amiga da Gleica',
        portrait: 'gleica',
        text: 'Gleica, essa música é tudo! Olha como o pátio da festa tá iluminado hoje!',
      },
    ],
  },
  prologo_festeiro: {
    id: 'prologo_festeiro',
    lines: [
      {
        speaker: 'Festeiro de Bonito',
        portrait: 'narrator',
        text: 'Hoje Bonito inteiro veio ver Zezé de Camargo & Luciano! Cuidado pra não se perder na multidão!',
      },
    ],
  },
  prologo_primeiro_olhar: {
    id: 'prologo_primeiro_olhar',
    lines: [
      {
        speaker: 'Narrador',
        portrait: 'narrator',
        text: 'Entre as luzes do palco e o coro da multidão, Gustavo vê uma garota sorrindo perto da grade.',
      },
      {
        speaker: 'Gustavo (17 anos)',
        portrait: 'gustavo',
        text: 'Espera... quem é ela? O mundo pareceu desacelerar por um segundo.',
      },
      {
        speaker: 'Gleica',
        portrait: 'gleica',
        text: '♪ É o amor... ♪ ...Oi? A gente já se conhece?',
      },
      {
        speaker: 'Narrador',
        portrait: 'narrator',
        text: 'Antes que Gustavo consiga responder, uma onda de fãs passa cantando o refrão e separa os dois!',
      },
      {
        speaker: 'Gustavo (17 anos)',
        portrait: 'gustavo',
        text: 'Ei, espera! Perdi ela de vista na multidão... Mas eu ainda vou descobrir quem ela é.',
      },
    ],
    setFlag: 'prologo_done',
    giveItemId: 'insignia_primeiro_olhar',
    unlockMemoryId: 'mem_01_bonito_show',
  },

  // ---------------- ATO 1 ----------------
  ato1_rua_da_vo: {
    id: 'ato1_rua_da_vo',
    lines: [
      {
        speaker: 'Vó (Rua da Vó)',
        portrait: 'vo',
        text: 'Gustavo, meu filho! O pessoal tá combinando de ir pra Praça do São João hoje à noite, dia 23 de junho!',
      },
      {
        speaker: 'Gustavo (17 anos)',
        portrait: 'gustavo',
        text: 'No meio da conversa nem pensei duas vezes e soltei na hora:',
      },
    ],
    choices: [
      {
        label: '"Eu vou!" (Com certeza!)',
        replyLines: [
          {
            speaker: 'Gustavo (17 anos)',
            portrait: 'gustavo',
            text: '"Eu vou!" — falei antes mesmo de saber os detalhes. Algo me dizia que hoje seria especial.',
          },
          {
            speaker: 'Vó (Rua da Vó)',
            portrait: 'vo',
            text: 'Vai lá, menino! Procura teu primo Ricardo lá na praça.',
          },
        ],
        setFlag: 'disse_eu_vou',
      },
      {
        label: '"Eu vou!" (Só se tiver forró)',
        replyLines: [
          {
            speaker: 'Gustavo (17 anos)',
            portrait: 'gustavo',
            text: '"Eu vou!" — respondi rindo, já sabendo que 23 de junho em Bonito tem fogueira e forró até tarde.',
          },
          {
            speaker: 'Vó (Rua da Vó)',
            portrait: 'vo',
            text: 'Teu primo Ricardo já tá te esperando lá perto da praça!',
          },
        ],
        setFlag: 'disse_eu_vou',
      },
    ],
  },
  ato1_ricardo: {
    id: 'ato1_ricardo',
    lines: [
      {
        speaker: 'Gustavo (17 anos)',
        portrait: 'gustavo',
        text: 'Ei, vocês viram meu primo Ricardo? ...Ah, tá ali!',
      },
      {
        speaker: 'Primo Ricardo',
        portrait: 'ricardo',
        text: 'Fala, primo! Chegou bem na hora da fogueira de 23 de junho! Adivinha quem também veio pra praça hoje?',
      },
      {
        speaker: 'Primo Ricardo',
        portrait: 'ricardo',
        text: 'Aquela garota do show de São Sebastião — a Gleica! Ela tá ali perto da fogueira ao nordeste.',
      },
      {
        speaker: 'Gustavo (17 anos)',
        portrait: 'gustavo',
        text: 'Sério?! Valeu demais, Ricardo! Dessa vez eu não deixo a multidão atrapalhar.',
      },
    ],
    setFlag: 'falou_com_ricardo',
  },
  ato1_encontro_sao_joao: {
    id: 'ato1_encontro_sao_joao',
    lines: [
      {
        speaker: 'Gleica',
        portrait: 'gleica',
        text: 'Olha só quem apareceu! O menino de aparelho que sumiu no show de Zezé de Camargo & Luciano!',
      },
      {
        speaker: 'Gustavo (17 anos)',
        portrait: 'gustavo',
        text: 'Haha, dessa vez eu me garanti! Meu nome é Gustavo. Eu tinha certeza que ia te reencontrar.',
      },
      {
        speaker: 'Gleica',
        portrait: 'gleica',
        text: 'Eu sou a Gleica. Que bom que você veio... Só tem um detalhe: você mora em Recife, né? São 142 km até Bonito.',
      },
      {
        speaker: 'Gustavo (17 anos)',
        portrait: 'gustavo',
        text: '142 km é só um número no mapa, Gleica. Se depender de mim, a gente vai se falar todo santo dia.',
      },
    ],
    setFlag: 'ato1_done',
    giveItemId: 'promessa_142km',
    unlockMemoryId: 'mem_02_eu_vou',
  },

  // ---------------- ATO 2 ----------------
  ato2_placa_km: {
    id: 'ato2_placa_km',
    lines: [
      {
        speaker: 'Placa da Estrada',
        portrait: 'narrator',
        text: 'ROTA PE: Recife ↔ Bonito — 142 km. "Entre serra, estrada e saudade, só o sinal forte conecta dois corações."',
      },
    ],
  },
  ato2_torre_intro: {
    id: 'ato2_torre_intro',
    lines: [
      {
        speaker: 'Narrador',
        portrait: 'narrator',
        text: 'A Torre de Comunicação está tentando manter Recife e Bonito conectados, mas uma sombra aparece no sinal!',
      },
      {
        speaker: 'Distância & Saudade',
        portrait: 'distancia',
        text: '142 km separam vocês! Créditos acabam, estradas são longas... Será que esse sentimento aguenta?',
      },
      {
        speaker: 'Gustavo (17 anos)',
        portrait: 'gustavo',
        text: 'Pode mandar o desafio! Tenho Ligação, SMS e Orkut carregados no máximo!',
      },
    ],
    triggerBattleId: 'batalha_saudade',
  },
  ato2_pos_batalha: {
    id: 'ato2_pos_batalha',
    lines: [
      {
        speaker: 'Gleica',
        portrait: 'gleica',
        text: 'Você realmente ligou, mandou SMS e encheu meu Orkut de recados! Sim, eu aceito namorar com você!',
      },
      {
        speaker: 'Gustavo (17 anos)',
        portrait: 'gustavo',
        text: 'Agora sim! Rumo ao próximo capítulo entre Recife e Bonito!',
      },
    ],
  },

  // ---------------- ATO 3 ----------------
  ato3_amigos: {
    id: 'ato3_amigos',
    lines: [
      {
        speaker: 'Primo Ricardo',
        portrait: 'ricardo',
        text: 'Quem diria, hein? De um "Eu vou!" na Rua da Vó até virar história oficial da família e dos amigos de infância!',
      },
    ],
  },
  ato3_lugares: {
    id: 'ato3_lugares',
    lines: [
      {
        speaker: 'Narrador',
        portrait: 'narrator',
        text: 'Marco das Viagens: Quantos finais de semana na estrada, novos lugares em Recife, passeios, risadas e planos pro futuro.',
      },
    ],
  },
  ato3_noivado: {
    id: 'ato3_noivado',
    lines: [
      {
        speaker: 'Gleica',
        portrait: 'gleica',
        text: 'Olha pra trás, Gustavo... Tudo começou com um olhar perdido em Bonito e tantos quilômetros vencidos.',
      },
      {
        speaker: 'Gustavo (17 anos)',
        portrait: 'gustavo',
        text: 'Cada viagem Recife ↔ Bonito, cada encontro com os amigos de infância e cada lugar novo com você me deu a mesma certeza.',
      },
      {
        speaker: 'Gustavo (17 anos)',
        portrait: 'gustavo',
        text: 'Gleica, essa aqui é só a Parte 1 da nossa história... Quer ficar noiva comigo e abrir a Parte 2 da nossa vida?',
      },
      {
        speaker: 'Gleica',
        portrait: 'gleica',
        text: 'Mil vezes SIM! ♥',
      },
    ],
    setFlag: 'ato3_done',
    giveItemId: 'chave_parte_2',
    unlockMemoryId: 'mem_04_noivado',
    triggerEnding: true,
  },
};

export const BATTLES: Record<string, BattleConfig> = {
  batalha_saudade: {
    id: 'batalha_saudade',
    enemyName: 'DISTÂNCIA & SAUDADE',
    enemySubtitle: 'NV. 142 • ROTA PE',
    playerMaxHp: 100,
    enemyMaxHp: 100,
    introText:
      'Um obstáculo selvagem apareceu na Rota PE: DISTÂNCIA & SAUDADE!',
    actions: [
      {
        id: 'ligacao',
        name: 'LIGAÇÃO',
        tag: 'VOZ',
        description: 'Ouvir a voz dela atravessa os 142 km na hora.',
        power: 35,
        heal: 10,
        playerMessage:
          'Gustavo usou LIGAÇÃO! A voz de Gleica do outro lado da linha aquece o coração!',
        enemyMessage:
          'Distância tentou cortar o sinal, mas a conexão continuou firme!',
      },
      {
        id: 'sms',
        name: 'SMS',
        tag: 'TEXTO',
        description: 'Mensagem rápida de "bom dia" e "tô com saudade".',
        power: 30,
        heal: 5,
        playerMessage:
          'Gustavo enviou um SMS cheio de carinho! Foi super efetivo!',
        enemyMessage:
          'Saudade tentou atrasar a entrega, mas o SMS chegou com sorriso!',
      },
      {
        id: 'orkut',
        name: 'ORKUT',
        tag: 'SCRAP',
        description: 'Depoimento público e scrap fofo no perfil dela.',
        power: 40,
        playerMessage:
          'Gustavo deixou um depoimento inesquecível no ORKUT! Dano crítico na Saudade!',
        enemyMessage:
          'Distância & Saudade está perdendo as forças diante de tanto carinho!',
      },
    ],
    victoryLines: [
      {
        speaker: 'Narrador',
        portrait: 'narrator',
        text: 'DISTÂNCIA & SAUDADE foi derrotada! O sinal entre Recife e Bonito nunca esteve tão forte.',
      },
      {
        speaker: 'Gustavo (17 anos)',
        portrait: 'gustavo',
        text: 'Gleica, eu não aguento mais só ficar na saudade... Quer namorar comigo?',
      },
      {
        speaker: 'Gleica',
        portrait: 'gleica',
        text: 'Estava esperando você pedir! Sim, sim e sim! ♥',
      },
    ],
    rewardItemId: 'sinal_namoro',
    rewardMemoryId: 'mem_03_torre_142km',
    setFlag: 'ato2_done',
  },
};
