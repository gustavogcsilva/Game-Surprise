import { SaveData } from '../types/game';

const SAVE_KEY = 'gleica_gustavo_parte1_save_v1';

export function createInitialSave(): SaveData {
  return {
    version: 1,
    started: false,
    currentMap: 'prologo_bonito',
    playerX: 10,
    playerY: 11,
    playerFacing: 'up',
    unlockedMemories: [],
    items: [],
    flags: {},
    completedEnding: false,
    updatedAt: new Date().toISOString(),
  };
}

export function loadSave(): SaveData {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return createInitialSave();
    const parsed = JSON.parse(raw) as Partial<SaveData>;
    const base = createInitialSave();
    return {
      ...base,
      ...parsed,
      flags: parsed.flags ?? {},
      items: Array.isArray(parsed.items) ? parsed.items : [],
      unlockedMemories: Array.isArray(parsed.unlockedMemories)
        ? parsed.unlockedMemories
        : [],
    };
  } catch {
    return createInitialSave();
  }
}

export function persistSave(data: SaveData): void {
  try {
    const payload: SaveData = {
      ...data,
      updatedAt: new Date().toISOString(),
    };
    localStorage.setItem(SAVE_KEY, JSON.stringify(payload));
  } catch {
    // Ignora falha de quota em modo privado
  }
}

export function clearSave(): SaveData {
  try {
    localStorage.removeItem(SAVE_KEY);
  } catch {
    // Ignora erro de storage
  }
  return createInitialSave();
}
