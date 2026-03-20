import { Decimal, D } from './bignum';
import { game } from './gameState.svelte';
import { BUILDINGS, BUILDING_MAP, buildingCps } from '../game/buildings';
import { UPGRADES, UPGRADE_MAP } from '../game/upgrades';
import { saveGame, loadGame } from './saveLoad';
import type { BuildingId } from '../game/buildings';

const TICK_MS = 50;          // 20 ticks per second
const SAVE_INTERVAL_MS = 30_000; // auto-save every 30 seconds
const MAX_OFFLINE_MS = 8 * 60 * 60 * 1000; // cap offline progress at 8 hours

let tickInterval: ReturnType<typeof setInterval> | null = null;
let lastTick = Date.now();
let timeSinceLastSave = 0;

/** Recompute cookies-per-second and cookies-per-click from current state. */
export function recalculate() {
  let totalCps = D(0);
  let cpcMult = D(1);

  // Per-building multipliers from upgrades
  const buildingMults: Partial<Record<BuildingId, Decimal>> = {};
  let globalCpsMult = D(1);

  for (const uid of game.upgrades) {
    const upgrade = UPGRADE_MAP[uid];
    if (!upgrade) continue;
    const { type, target, multiplier } = upgrade.effect;
    if (type === 'building_mult' && target) {
      buildingMults[target] = (buildingMults[target] ?? D(1)).mul(multiplier);
    } else if (type === 'global_cps') {
      globalCpsMult = globalCpsMult.mul(multiplier);
    } else if (type === 'click_mult') {
      cpcMult = cpcMult.mul(multiplier);
    }
  }

  // Sum up CPS from all buildings
  for (const def of BUILDINGS) {
    const count = game.buildings[def.id] ?? 0;
    if (count === 0) continue;
    const upgMult = buildingMults[def.id] ?? D(1);
    totalCps = totalCps.add(buildingCps(def, count, upgMult));
  }

  totalCps = totalCps.mul(globalCpsMult).mul(game.prestigeMultiplier);

  // CPC: base 1 + bonus from cursors
  const cursorCount = game.buildings.cursor ?? 0;
  const baseCpc = D(1).add(D(cursorCount).mul(0.1));
  game.cookiesPerClick = baseCpc.mul(cpcMult).mul(game.prestigeMultiplier);
  game.cookiesPerSecond = totalCps;
}

/** Process one tick of delta seconds. */
function tick(deltaMs: number) {
  const deltaSeconds = deltaMs / 1000;
  const produced = game.cookiesPerSecond.mul(deltaSeconds);

  game.cookies = game.cookies.add(produced);
  game.cookiesThisRun = game.cookiesThisRun.add(produced);
  game.totalCookies = game.totalCookies.add(produced);
  game.totalPlayTime += deltaMs;

  timeSinceLastSave += deltaMs;
  if (timeSinceLastSave >= SAVE_INTERVAL_MS) {
    timeSinceLastSave = 0;
    saveGame();
  }
}

/** Called when player clicks the cookie. */
export function clickCookie() {
  game.cookies = game.cookies.add(game.cookiesPerClick);
  game.cookiesThisRun = game.cookiesThisRun.add(game.cookiesPerClick);
  game.totalCookies = game.totalCookies.add(game.cookiesPerClick);
}

/** Buy one unit of a building. Returns true if successful. */
export function buyBuilding(id: BuildingId): boolean {
  const def = BUILDING_MAP[id];
  if (!def) return false;
  const owned = game.buildings[id] ?? 0;
  const cost = def.baseCost.mul(Math.pow(def.costMultiplier, owned));
  if (game.cookies.lt(cost)) return false;

  game.cookies = game.cookies.sub(cost);
  game.buildings = { ...game.buildings, [id]: owned + 1 };
  recalculate();
  return true;
}

/** Buy an upgrade. Returns true if successful. */
export function buyUpgrade(id: string): boolean {
  const upgrade = UPGRADE_MAP[id];
  if (!upgrade || game.upgrades.has(id)) return false;
  if (game.cookies.lt(upgrade.cost)) return false;
  if (!upgrade.unlockCondition(game.buildings, game.totalCookies)) return false;

  game.cookies = game.cookies.sub(upgrade.cost);
  game.upgrades = new Set([...game.upgrades, id]);
  recalculate();
  game.addNotification(`Upgraded: ${upgrade.name}`, 'upgrade');
  return true;
}

/** Start the game loop. */
export function startLoop() {
  const loaded = loadGame();
  if (loaded) {
    // Apply offline progress
    const now = Date.now();
    const offlineMs = Math.min(now - game.lastSaveTime, MAX_OFFLINE_MS);
    if (offlineMs > 5000) {
      recalculate();
      const offlineProduced = game.cookiesPerSecond.mul(offlineMs / 1000);
      game.cookies = game.cookies.add(offlineProduced);
      game.cookiesThisRun = game.cookiesThisRun.add(offlineProduced);
      game.totalCookies = game.totalCookies.add(offlineProduced);
      const minutes = Math.round(offlineMs / 60000);
      game.addNotification(`Welcome back! ${minutes}m offline: +${offlineProduced.toExponential(2)} cookies`, 'info');
    }
  }

  recalculate();
  lastTick = Date.now();

  tickInterval = setInterval(() => {
    const now = Date.now();
    const delta = Math.min(now - lastTick, 5000); // clamp runaway delta
    lastTick = now;
    tick(delta);
  }, TICK_MS);
}

export function stopLoop() {
  if (tickInterval !== null) {
    clearInterval(tickInterval);
    tickInterval = null;
  }
  saveGame();
}
