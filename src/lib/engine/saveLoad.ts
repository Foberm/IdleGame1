import { game } from './gameState.svelte';

const SAVE_KEY = 'idle_cookie_save_v1';

export function saveGame() {
  try {
    const data = game.toJSON();
    game.lastSaveTime = Date.now();
    localStorage.setItem(SAVE_KEY, JSON.stringify(data));
  } catch (e) {
    console.warn('Save failed:', e);
  }
}

export function loadGame(): boolean {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return false;
    const data = JSON.parse(raw) as Record<string, unknown>;
    game.fromJSON(data);
    return true;
  } catch (e) {
    console.warn('Load failed:', e);
    return false;
  }
}

export function deleteSave() {
  localStorage.removeItem(SAVE_KEY);
}
