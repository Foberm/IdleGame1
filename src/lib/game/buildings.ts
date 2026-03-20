import { Decimal, D } from '../engine/bignum';

export type BuildingId = 'cursor' | 'grandma' | 'farm' | 'mine' | 'factory' | 'bank' | 'temple' | 'wizard';

export interface BuildingDef {
  id: BuildingId;
  name: string;
  emoji: string;
  description: string;
  baseCost: Decimal;
  baseCps: Decimal;       // cookies per second per building
  costMultiplier: number; // geometric cost scaling (default 1.15)
}

export const BUILDINGS: BuildingDef[] = [
  {
    id: 'cursor',
    name: 'Cursor',
    emoji: '👆',
    description: 'Autoclicks once every 10 seconds.',
    baseCost: D(15),
    baseCps: D(0.1),
    costMultiplier: 1.15,
  },
  {
    id: 'grandma',
    name: 'Grandma',
    emoji: '👵',
    description: 'A kindly old lady who bakes cookies.',
    baseCost: D(100),
    baseCps: D(0.5),
    costMultiplier: 1.15,
  },
  {
    id: 'farm',
    name: 'Farm',
    emoji: '🌾',
    description: 'Grows cookie plants from cookie seeds.',
    baseCost: D(1100),
    baseCps: D(4),
    costMultiplier: 1.15,
  },
  {
    id: 'mine',
    name: 'Mine',
    emoji: '⛏️',
    description: 'Extracts rich cookie dough from the earth.',
    baseCost: D(12000),
    baseCps: D(10),
    costMultiplier: 1.15,
  },
  {
    id: 'factory',
    name: 'Factory',
    emoji: '🏭',
    description: 'Produces large quantities of cookies.',
    baseCost: D(130000),
    baseCps: D(40),
    costMultiplier: 1.15,
  },
  {
    id: 'bank',
    name: 'Bank',
    emoji: '🏦',
    description: 'Generates cookies from interest.',
    baseCost: D(1_400_000),
    baseCps: D(100),
    costMultiplier: 1.15,
  },
  {
    id: 'temple',
    name: 'Temple',
    emoji: '⛩️',
    description: 'Cookies are worshipped here.',
    baseCost: D(20_000_000),
    baseCps: D(400),
    costMultiplier: 1.15,
  },
  {
    id: 'wizard',
    name: 'Wizard Tower',
    emoji: '🧙',
    description: 'Summons cookies from the void.',
    baseCost: D(330_000_000),
    baseCps: D(1_666),
    costMultiplier: 1.15,
  },
];

export const BUILDING_MAP = Object.fromEntries(
  BUILDINGS.map(b => [b.id, b])
) as Record<BuildingId, BuildingDef>;

/** Cost of the nth purchase of a building (0-indexed count of already owned). */
export function buildingCost(def: BuildingDef, owned: number): Decimal {
  // price = baseCost * multiplier^owned
  return def.baseCost.mul(Math.pow(def.costMultiplier, owned));
}

/** Total CPS contribution from one building type. */
export function buildingCps(def: BuildingDef, count: number, upgradeMult: Decimal): Decimal {
  return def.baseCps.mul(count).mul(upgradeMult);
}
