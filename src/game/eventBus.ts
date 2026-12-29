import { Direction, MapId, SaveData } from '../types/game';

type Listener<T = unknown> = (payload: T) => void;

class TypedEventBus {
  private listeners = new Map<string, Set<Listener>>();

  on<T = unknown>(event: string, fn: Listener<T>): () => void {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set());
    }
    const set = this.listeners.get(event)!;
    set.add(fn as Listener);
    return () => {
      set.delete(fn as Listener);
    };
  }

  emit<T = unknown>(event: string, payload?: T): void {
    const set = this.listeners.get(event);
    if (!set) return;
    set.forEach((fn) => fn(payload));
  }
}

export const gameBus = new TypedEventBus();

export const BUS_EVENTS = {
  // React -> Phaser
  VIRTUAL_DIR: 'virtual:dir', // Direction | null
  ACTION_PRESS: 'input:action',
  CANCEL_PRESS: 'input:cancel',
  SET_LOCKED: 'game:setLocked', // boolean
  LOAD_SAVE: 'game:loadSave', // SaveData
  TELEPORT: 'game:teleport', // { mapId: MapId; x: number; y: number }
  REFRESH_ENTITIES: 'game:refreshEntities', // Record<string, boolean>

  // Phaser -> React
  SCENE_READY: 'scene:ready',
  INTERACT_DIALOGUE: 'npc:dialogue', // string (dialogueId)
  PORTAL_LOCKED: 'portal:locked', // string (message)
  MAP_CHANGED: 'map:changed', // { mapId: MapId; x: number; y: number; facing: Direction }
  PLAYER_MOVED: 'player:moved', // { mapId: MapId; x: number; y: number; facing: Direction }
} as const;

export type VirtualDirPayload = Direction | null;
export type TeleportPayload = { mapId: MapId; x: number; y: number };
export type PlayerMovedPayload = {
  mapId: MapId;
  x: number;
  y: number;
  facing: Direction;
};
export type SavePayload = SaveData;
