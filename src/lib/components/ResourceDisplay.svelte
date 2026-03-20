<script lang="ts">
  import { game } from '../engine/gameState.svelte';
  import { formatDecimal, formatRate } from '../engine/bignum';
</script>

<div class="resource-display">
  <div class="cookie-count">
    <span class="count">{formatDecimal(game.cookies)}</span>
    <span class="label">cookies</span>
  </div>
  <div class="stats">
    <span class="stat">
      <span class="stat-value">{formatRate(game.cookiesPerSecond)}</span>
      <span class="stat-label">per second</span>
    </span>
    <span class="stat-divider">·</span>
    <span class="stat">
      <span class="stat-value">{formatDecimal(game.cookiesPerClick)}</span>
      <span class="stat-label">per click</span>
    </span>
    {#if game.prestigeCount > 0}
      <span class="stat-divider">·</span>
      <span class="stat prestige-stat">
        <span class="stat-value">{game.prestigeMultiplier.toFixed(2)}×</span>
        <span class="stat-label">prestige</span>
      </span>
    {/if}
  </div>
</div>

<style>
  .resource-display {
    text-align: center;
    padding: 1.5rem 1rem 1rem;
  }
  .cookie-count {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.1rem;
  }
  .count {
    font-size: clamp(1.8rem, 5vw, 3rem);
    font-weight: 700;
    color: var(--color-secondary);
    font-variant-numeric: tabular-nums;
    line-height: 1;
    letter-spacing: -0.02em;
  }
  .label {
    font-size: 0.8rem;
    color: var(--color-text-muted);
    text-transform: uppercase;
    letter-spacing: 0.1em;
  }
  .stats {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    margin-top: 0.6rem;
    flex-wrap: wrap;
  }
  .stat {
    display: flex;
    gap: 0.3rem;
    align-items: baseline;
  }
  .stat-value {
    font-size: 0.85rem;
    font-weight: 600;
    color: var(--color-text);
    font-variant-numeric: tabular-nums;
  }
  .stat-label {
    font-size: 0.75rem;
    color: var(--color-text-muted);
  }
  .stat-divider {
    color: var(--color-border);
  }
  .prestige-stat .stat-value {
    color: var(--color-accent);
  }
</style>
