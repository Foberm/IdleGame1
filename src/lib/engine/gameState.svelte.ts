import { Decimal, D, ZERO } from './bignum';
import type { BuildingId } from '../game/buildings';
import type { UpgradeId } from '../game/upgrades';

export interface BuildingState {
  id: BuildingId;
  count: number;
}

export interface GameState {
  // Core resources
  cookies: Decimal;
  totalCookies: Decimal;      // all-time, never reset
  cookiesThisRun: Decimal;    // reset on prestige

  // Click power
  cookiesPerClick: Decimal;

  // Production
  cookiesPerSecond: Decimal;

  // Buildings: map of id -> count
  buildings: Record<BuildingId, number>;

  // Unlocked upgrades (purchased)
  upgrades: Set<UpgradeId>;

  // Prestige
  prestigeCount: number;
  prestigeMultiplier: Decimal;

  // Meta
  startTime: number;
  lastSaveTime: number;
  totalPlayTime: number;       // ms
}

function defaultState(): GameState {
  return {
    cookies: ZERO,
    totalCookies: ZERO,
    cookiesThisRun: ZERO,
    cookiesPerClick: D(1),
    cookiesPerSecond: ZERO,
    buildings: {
      cursor: 0,
      grandma: 0,
      farm: 0,
      mine: 0,
      factory: 0,
      bank: 0,
      temple: 0,
      wizard: 0,
    },
    upgrades: new Set(),
    prestigeCount: 0,
    prestigeMultiplier: D(1),
    startTime: Date.now(),
    lastSaveTime: Date.now(),
    totalPlayTime: 0,
  };
}

// Svelte 5 runes-based reactive state
class GameStore {
  cookies = $state(ZERO);
  totalCookies = $state(ZERO);
  cookiesThisRun = $state(ZERO);
  cookiesPerClick = $state(D(1));
  cookiesPerSecond = $state(ZERO);
  buildings = $state<Record<BuildingId, number>>({
    cursor: 0,
    grandma: 0,
    farm: 0,
    mine: 0,
    factory: 0,
    bank: 0,
    temple: 0,
    wizard: 0,
  });
  upgrades = $state(new Set<UpgradeId>());
  prestigeCount = $state(0);
  prestigeMultiplier = $state(D(1));
  startTime = $state(Date.now());
  lastSaveTime = $state(Date.now());
  totalPlayTime = $state(0);

  // Notification queue
  notifications = $state<Array<{ id: number; message: string; type: 'info' | 'upgrade' | 'prestige' }>>([]);
  private _notifCounter = 0;

  addNotification(message: string, type: 'info' | 'upgrade' | 'prestige' = 'info') {
    const id = ++this._notifCounter;
    this.notifications = [...this.notifications, { id, message, type }];
    setTimeout(() => {
      this.notifications = this.notifications.filter(n => n.id !== id);
    }, 3500);
  }

  reset() {
    const fresh = defaultState();
    this.cookies = fresh.cookies;
    this.totalCookies = fresh.totalCookies;
    this.cookiesThisRun = fresh.cookiesThisRun;
    this.cookiesPerClick = fresh.cookiesPerClick;
    this.cookiesPerSecond = fresh.cookiesPerSecond;
    this.buildings = { ...fresh.buildings };
    this.upgrades = new Set();
    this.prestigeCount = fresh.prestigeCount;
    this.prestigeMultiplier = fresh.prestigeMultiplier;
    this.startTime = fresh.startTime;
    this.lastSaveTime = fresh.lastSaveTime;
    this.totalPlayTime = fresh.totalPlayTime;
  }

  toJSON(): object {
    return {
      cookies: this.cookies.toString(),
      totalCookies: this.totalCookies.toString(),
      cookiesThisRun: this.cookiesThisRun.toString(),
      cookiesPerClick: this.cookiesPerClick.toString(),
      cookiesPerSecond: this.cookiesPerSecond.toString(),
      buildings: { ...this.buildings },
      upgrades: [...this.upgrades],
      prestigeCount: this.prestigeCount,
      prestigeMultiplier: this.prestigeMultiplier.toString(),
      startTime: this.startTime,
      lastSaveTime: this.lastSaveTime,
      totalPlayTime: this.totalPlayTime,
    };
  }

  fromJSON(data: Record<string, unknown>) {
    this.cookies = new Decimal(data.cookies as string);
    this.totalCookies = new Decimal(data.totalCookies as string);
    this.cookiesThisRun = new Decimal(data.cookiesThisRun as string);
    this.cookiesPerClick = new Decimal(data.cookiesPerClick as string);
    this.cookiesPerSecond = new Decimal(data.cookiesPerSecond as string);
    this.buildings = { ...(data.buildings as Record<BuildingId, number>) };
    this.upgrades = new Set(data.upgrades as UpgradeId[]);
    this.prestigeCount = data.prestigeCount as number;
    this.prestigeMultiplier = new Decimal(data.prestigeMultiplier as string);
    this.startTime = data.startTime as number;
    this.lastSaveTime = data.lastSaveTime as number;
    this.totalPlayTime = data.totalPlayTime as number;
  }
}

export const game = new GameStore();
