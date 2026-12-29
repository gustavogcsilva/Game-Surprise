export type Direction = 'up' | 'down' | 'left' | 'right';

export type MapId =
  | 'prologo_bonito'
  | 'ato1_praca'
  | 'ato2_rota'
  | 'ato3_recife';

export type PortraitId =
  | 'gustavo'
  | 'gleica'
  | 'ricardo'
  | 'vo'
  | 'narrator'
  | 'distancia'
  | 'zeze';

export interface DialogueLine {
  speaker: string;
  portrait: PortraitId;
  text: string;
}

export interface DialogueChoice {
  label: string;
  /** Resposta imediata antes de concluir ou seguir para outro nó */
  replyLines?: DialogueLine[];
  nextDialogueId?: string;
  setFlag?: string;
  unlockMemoryId?: string;
  giveItemId?: string;
  triggerBattleId?: string;
  teleportTo?: {
    mapId: MapId;
    x: number;
    y: number;
  };
  triggerEnding?: boolean;
}

export interface DialogueNode {
  id: string;
  lines: DialogueLine[];
  choices?: DialogueChoice[];
  setFlag?: string;
  unlockMemoryId?: string;
  giveItemId?: string;
  triggerBattleId?: string;
  teleportTo?: {
    mapId: MapId;
    x: number;
    y: number;
  };
  triggerEnding?: boolean;
}

export interface InventoryItem {
  id: string;
  name: string;
  badgeLabel: string;
  description: string;
  chapter: string;
  accentColor: string;
  iconType: 'eye' | 'promise' | 'signal' | 'key';
}

export interface MemoryEntry {
  id: string;
  number: string;
  title: string;
  dateLabel: string;
  location: string;
  chapter: string;
  summary: string;
  quote: string;
  portrait: PortraitId;
  /** Caminho opcional em public/memories/ para foto real da fase */
  photoPath?: string;
}

export interface BattleAction {
  id: string;
  name: string;
  tag: string;
  description: string;
  power: number;
  heal?: number;
  playerMessage: string;
  enemyMessage: string;
}

export interface BattleConfig {
  id: string;
  enemyName: string;
  enemySubtitle: string;
  playerMaxHp: number;
  enemyMaxHp: number;
  introText: string;
  victoryLines: DialogueLine[];
  actions: BattleAction[];
  rewardItemId: string;
  rewardMemoryId: string;
  setFlag: string;
  afterVictoryTeleport?: {
    mapId: MapId;
    x: number;
    y: number;
  };
}

export interface NpcPlacement {
  id: string;
  name: string;
  spriteKey:
    | 'gleica'
    | 'ricardo'
    | 'vo'
    | 'crowd'
    | 'tower'
    | 'ring'
    | 'sign'
    | 'zeze'
    | 'luciano'
    | 'amigo'
    | 'amiga';
  x: number;
  y: number;
  facing: Direction;
  dialogueId: string;
  /** Só aparece se esta flag estiver true */
  requiredFlag?: string;
  /** Fica oculto se esta flag estiver true */
  hiddenIfFlag?: string;
  /** Ícone flutuante retrô acima do NPC */
  indicator?: '!' | '?' | '♥';
}

export interface PortalPlacement {
  id: string;
  x: number;
  y: number;
  targetMap: MapId;
  spawnX: number;
  spawnY: number;
  requiredFlag?: string;
  lockedMessage?: string;
  label: string;
}

export interface MapMetadata {
  id: MapId;
  chapterLabel: string;
  title: string;
  subtitle: string;
  dateLabel: string;
  objective: string;
  requiredFlagForObjective?: string;
  nextObjective?: string;
  /** Slot opcional para arquivo de áudio local (ex.: '/audio/minha-faixa.mp3') */
  audioTrackUrl?: string;
}

export interface SaveData {
  version: number;
  started: boolean;
  currentMap: MapId;
  playerX: number;
  playerY: number;
  playerFacing: Direction;
  unlockedMemories: string[];
  items: string[];
  flags: Record<string, boolean>;
  completedEnding: boolean;
  updatedAt: string;
}

export interface ActiveDialogueState {
  node: DialogueNode;
  lineIndex: number;
  awaitingChoice: boolean;
  branchLines: DialogueLine[] | null;
  branchIndex: number;
  pendingChoiceEffects?: DialogueChoice | null;
}

export interface ActiveBattleState {
  config: BattleConfig;
  playerHp: number;
  enemyHp: number;
  phase: 'intro' | 'menu' | 'animating' | 'victory';
  logText: string;
  victoryLineIndex: number;
}

export interface ToastNotification {
  id: string;
  title: string;
  subtitle: string;
  kind: 'item' | 'memory' | 'save';
}
