import { Decimal, D } from '../engine/bignum';
import type { BuildingId } from './buildings';

export type UpgradeId = string;

export interface UpgradeDef {
  id: UpgradeId;
  name: string;
  emoji: string;
  description: string;
  cost: Decimal;
  /** Returns true when the upgrade should be available to purchase */
  unlockCondition: (buildings: Record<BuildingId, number>, totalCookies: Decimal) => boolean;
  /** Applies effect — returns new [cpsMultiplier, cpcMultiplier] adjustments */
  effect: {
    type: 'building_mult' | 'global_cps' | 'click_mult';
    target?: BuildingId;
    multiplier: number;
  };
}

export const UPGRADES: UpgradeDef[] = [
  // Cursor upgrades
  {
    id: 'reinforced_index_finger',
    name: 'Reinforced Index Finger',
    emoji: '☝️',
    description: 'Cursors and clicking are twice as powerful.',
    cost: D(100),
    unlockCondition: (b) => b.cursor >= 1,
    effect: { type: 'building_mult', target: 'cursor', multiplier: 2 },
  },
  {
    id: 'carpal_tunnel_prevention',
    name: 'Carpal Tunnel Prevention Cream',
    emoji: '🧴',
    description: 'Cursors are twice as efficient.',
    cost: D(500),
    unlockCondition: (b) => b.cursor >= 1,
    effect: { type: 'building_mult', target: 'cursor', multiplier: 2 },
  },
  {
    id: 'ambidextrous',
    name: 'Ambidextrous',
    emoji: '🤲',
    description: 'Cursors are twice as efficient.',
    cost: D(10_000),
    unlockCondition: (b) => b.cursor >= 10,
    effect: { type: 'building_mult', target: 'cursor', multiplier: 2 },
  },
  // Grandma upgrades
  {
    id: 'forwards_from_grandma',
    name: 'Forwards From Grandma',
    emoji: '📧',
    description: 'Grandmas are twice as efficient.',
    cost: D(1000),
    unlockCondition: (b) => b.grandma >= 1,
    effect: { type: 'building_mult', target: 'grandma', multiplier: 2 },
  },
  {
    id: 'steel_plated_rolling_pins',
    name: 'Steel-Plated Rolling Pins',
    emoji: '🏗️',
    description: 'Grandmas are twice as efficient.',
    cost: D(5000),
    unlockCondition: (b) => b.grandma >= 5,
    effect: { type: 'building_mult', target: 'grandma', multiplier: 2 },
  },
  {
    id: 'lubricated_dentures',
    name: 'Lubricated Dentures',
    emoji: '🦷',
    description: 'Grandmas are twice as efficient.',
    cost: D(50_000),
    unlockCondition: (b) => b.grandma >= 25,
    effect: { type: 'building_mult', target: 'grandma', multiplier: 2 },
  },
  // Farm upgrades
  {
    id: 'cheap_hoes',
    name: 'Cheap Hoes',
    emoji: '🌱',
    description: 'Farms are twice as efficient.',
    cost: D(11_000),
    unlockCondition: (b) => b.farm >= 1,
    effect: { type: 'building_mult', target: 'farm', multiplier: 2 },
  },
  {
    id: 'fertilizer',
    name: 'Fertilizer',
    emoji: '🌿',
    description: 'Farms are twice as efficient.',
    cost: D(55_000),
    unlockCondition: (b) => b.farm >= 5,
    effect: { type: 'building_mult', target: 'farm', multiplier: 2 },
  },
  // Mine upgrades
  {
    id: 'sugar_gas',
    name: 'Sugar Gas',
    emoji: '⛽',
    description: 'Mines are twice as efficient.',
    cost: D(120_000),
    unlockCondition: (b) => b.mine >= 1,
    effect: { type: 'building_mult', target: 'mine', multiplier: 2 },
  },
  {
    id: 'megadrill',
    name: 'Megadrill',
    emoji: '🔩',
    description: 'Mines are twice as efficient.',
    cost: D(600_000),
    unlockCondition: (b) => b.mine >= 5,
    effect: { type: 'building_mult', target: 'mine', multiplier: 2 },
  },
  // Factory upgrades
  {
    id: 'sturdier_conveyor_belts',
    name: 'Sturdier Conveyor Belts',
    emoji: '⚙️',
    description: 'Factories are twice as efficient.',
    cost: D(1_300_000),
    unlockCondition: (b) => b.factory >= 1,
    effect: { type: 'building_mult', target: 'factory', multiplier: 2 },
  },
  // Global multipliers
  {
    id: 'lucky_day',
    name: 'Lucky Day',
    emoji: '🍀',
    description: 'Cookie production is 5% more efficient.',
    cost: D(777_777),
    unlockCondition: (_b, total) => total.gte(D(1_000_000)),
    effect: { type: 'global_cps', multiplier: 1.05 },
  },
  {
    id: 'a_million_fingers',
    name: 'A Million Fingers',
    emoji: '🖐️',
    description: 'Each cursor adds +0.1 to the power of your click.',
    cost: D(1_000_000),
    unlockCondition: (b) => b.cursor >= 25,
    effect: { type: 'click_mult', multiplier: 2 },
  },
  {
    id: 'trillion_fingers',
    name: 'Trillion Fingers',
    emoji: '🤙',
    description: 'Clicking is 5× as powerful.',
    cost: D(100_000_000),
    unlockCondition: (b) => b.cursor >= 50,
    effect: { type: 'click_mult', multiplier: 5 },
  },
];

export const UPGRADE_MAP = Object.fromEntries(
  UPGRADES.map(u => [u.id, u])
) as Record<UpgradeId, UpgradeDef>;
