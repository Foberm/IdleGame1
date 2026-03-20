import { Decimal, D } from '../engine/bignum';
import { game } from '../engine/gameState.svelte';
import type { BuildingId } from './buildings';

/** How many prestige points a run with `totalCookiesThisRun` earns. */
export function computePrestigeGain(cookiesThisRun: Decimal): Decimal {
  // 1 prestige point per 1 trillion (1e12) cookies baked this run
  const raw = cookiesThisRun.div(D(1e12)).sqrt();
  return raw.floor();
}

/** Multiplier from prestige points (each point = +1% global production). */
export function computePrestigeMultiplier(prestigeCount: number): Decimal {
  return D(1).add(D(prestigeCount).mul(0.01));
}

export const PRESTIGE_THRESHOLD = D(1e12); // 1 trillion cookies to unlock prestige

export function canPrestige(cookiesThisRun: Decimal): boolean {
  return cookiesThisRun.gte(PRESTIGE_THRESHOLD);
}

/** Perform a prestige reset. Returns the new prestige count. */
export function doPrestige(): number {
  const gain = computePrestigeGain(game.cookiesThisRun);
  const newPrestigeCount = game.prestigeCount + gain.toNumber();

  // Reset progress
  game.cookies = D(0);
  game.cookiesThisRun = D(0);
  game.cookiesPerClick = D(1);
  game.cookiesPerSecond = D(0);
  game.buildings = {
    cursor: 0,
    grandma: 0,
    farm: 0,
    mine: 0,
    factory: 0,
    bank: 0,
    temple: 0,
    wizard: 0,
  } as Record<BuildingId, number>;
  game.upgrades = new Set();

  // Apply prestige
  game.prestigeCount = newPrestigeCount;
  game.prestigeMultiplier = computePrestigeMultiplier(newPrestigeCount);

  game.addNotification(`Prestige! +${gain.toFixed(0)} points. Multiplier: ${game.prestigeMultiplier.toFixed(2)}×`, 'prestige');

  return newPrestigeCount;
}
