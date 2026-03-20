<script lang="ts">
  import { BUILDINGS, buildingCost, type BuildingDef } from '../game/buildings';
  import { buyBuilding } from '../engine/gameLoop';
  import { game } from '../engine/gameState.svelte';
  import { formatDecimal } from '../engine/bignum';
  import Decimal from 'break_infinity.js';

  function getCost(def: BuildingDef): Decimal {
    return buildingCost(def, game.buildings[def.id] ?? 0);
  }

  function canAfford(def: BuildingDef): boolean {
    return game.cookies.gte(getCost(def));
  }

  function handleBuy(id: typeof BUILDINGS[number]['id']) {
    buyBuilding(id);
  }
</script>

<div class="panel">
  <h2 class="panel-title">Buildings</h2>
  <ul class="building-list">
    {#each BUILDINGS as def (def.id)}
      {@const count = game.buildings[def.id] ?? 0}
      {@const cost = getCost(def)}
      {@const affordable = canAfford(def)}
      <li>
        <button
          class="building-row"
          class:affordable
          class:owned={count > 0}
          onclick={() => handleBuy(def.id)}
          title={def.description}
        >
          <span class="building-emoji">{def.emoji}</span>
          <div class="building-info">
            <span class="building-name">{def.name}</span>
            <span class="building-desc">{def.description}</span>
          </div>
          <div class="building-right">
            <span class="building-count">{count}</span>
            <span class="building-cost" class:can-afford={affordable}>🍪 {formatDecimal(cost)}</span>
          </div>
        </button>
      </li>
    {/each}
  </ul>
</div>

<style>
  .panel {
    background: var(--color-surface-2);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-card);
    overflow: hidden;
  }

  .panel-title {
    font-size: 0.7rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: var(--color-text-muted);
    padding: 0.75rem 1rem 0.5rem;
    border-bottom: 1px solid var(--color-border);
  }

  .building-list {
    list-style: none;
  }

  .building-row {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    width: 100%;
    padding: 0.65rem 1rem;
    background: none;
    border: none;
    border-bottom: 1px solid var(--color-border);
    cursor: pointer;
    text-align: left;
    color: var(--color-text);
    opacity: 0.45;
    transition: background 0.15s, opacity 0.15s;
  }

  .building-list li:last-child .building-row {
    border-bottom: none;
  }

  .building-row.affordable {
    opacity: 1;
  }

  .building-row.owned {
    opacity: 0.8;
  }

  .building-row.affordable:hover {
    background: var(--color-surface-3);
  }

  .building-row:active {
    background: var(--color-surface-3);
  }

  .building-emoji {
    font-size: 1.4rem;
    flex-shrink: 0;
    width: 2rem;
    text-align: center;
  }

  .building-info {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 0.1rem;
  }

  .building-name {
    font-size: 0.85rem;
    font-weight: 600;
  }

  .building-desc {
    font-size: 0.7rem;
    color: var(--color-text-muted);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .building-right {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 0.1rem;
    flex-shrink: 0;
  }

  .building-count {
    font-size: 1rem;
    font-weight: 700;
    color: var(--color-primary);
    font-variant-numeric: tabular-nums;
    min-width: 1.5rem;
    text-align: right;
  }

  .building-cost {
    font-size: 0.7rem;
    color: var(--color-text-muted);
    font-variant-numeric: tabular-nums;
  }

  .building-cost.can-afford {
    color: var(--color-accent);
  }
</style>
