<script lang="ts">
  import { UPGRADES } from '../game/upgrades';
  import { buyUpgrade } from '../engine/gameLoop';
  import { game } from '../engine/gameState.svelte';
  import { formatDecimal } from '../engine/bignum';

  // Derive available (unlocked but not yet purchased) upgrades
  const availableUpgrades = $derived(
    UPGRADES.filter(u =>
      !game.upgrades.has(u.id) &&
      u.unlockCondition(game.buildings, game.totalCookies)
    )
  );
</script>

{#if availableUpgrades.length > 0}
  <div class="panel">
    <h2 class="panel-title">Upgrades</h2>
    <div class="upgrade-grid">
      {#each availableUpgrades as u (u.id)}
        {@const affordable = game.cookies.gte(u.cost)}
        <button
          class="upgrade-btn"
          class:affordable
          onclick={() => buyUpgrade(u.id)}
          title={`${u.name}: ${u.description}\nCost: ${formatDecimal(u.cost)} cookies`}
        >
          <span class="upgrade-emoji">{u.emoji}</span>
          <div class="upgrade-info">
            <span class="upgrade-name">{u.name}</span>
            <span class="upgrade-cost" class:can-afford={affordable}>🍪 {formatDecimal(u.cost)}</span>
          </div>
        </button>
      {/each}
    </div>
  </div>
{/if}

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

  .upgrade-grid {
    display: flex;
    flex-direction: column;
    gap: 0;
  }

  .upgrade-btn {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.6rem 1rem;
    background: none;
    border: none;
    border-bottom: 1px solid var(--color-border);
    cursor: pointer;
    text-align: left;
    color: var(--color-text);
    opacity: 0.5;
    transition: background 0.15s, opacity 0.15s;
    width: 100%;
  }

  .upgrade-btn:last-child {
    border-bottom: none;
  }

  .upgrade-btn.affordable {
    opacity: 1;
  }

  .upgrade-btn.affordable:hover {
    background: var(--color-surface-3);
  }

  .upgrade-emoji {
    font-size: 1.3rem;
    flex-shrink: 0;
  }

  .upgrade-info {
    display: flex;
    flex-direction: column;
    gap: 0.1rem;
    flex: 1;
    min-width: 0;
  }

  .upgrade-name {
    font-size: 0.82rem;
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .upgrade-cost {
    font-size: 0.7rem;
    color: var(--color-text-muted);
    font-variant-numeric: tabular-nums;
  }

  .upgrade-cost.can-afford {
    color: var(--color-accent);
  }
</style>
