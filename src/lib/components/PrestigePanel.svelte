<script lang="ts">
  import { game } from '../engine/gameState.svelte';
  import { canPrestige, computePrestigeGain, PRESTIGE_THRESHOLD, doPrestige } from '../game/prestige';
  import { recalculate } from '../engine/gameLoop';
  import { formatDecimal } from '../engine/bignum';

  let showConfirm = $state(false);

  const prestigeAvailable = $derived(canPrestige(game.cookiesThisRun));
  const gain = $derived(computePrestigeGain(game.cookiesThisRun));

  function handlePrestige() {
    if (!prestigeAvailable) return;
    if (!showConfirm) {
      showConfirm = true;
      return;
    }
    doPrestige();
    recalculate();
    showConfirm = false;
  }
</script>

<div class="panel">
  <h2 class="panel-title">Prestige</h2>
  <div class="prestige-body">
    <div class="prestige-info">
      <div class="info-row">
        <span class="info-label">Prestige resets</span>
        <span class="info-value">{game.prestigeCount}</span>
      </div>
      <div class="info-row">
        <span class="info-label">Global multiplier</span>
        <span class="info-value accent">{game.prestigeMultiplier.toFixed(2)}×</span>
      </div>
      <div class="info-row">
        <span class="info-label">Cookies this run</span>
        <span class="info-value">{formatDecimal(game.cookiesThisRun)}</span>
      </div>
      <div class="info-row">
        <span class="info-label">Threshold</span>
        <span class="info-value">{formatDecimal(PRESTIGE_THRESHOLD)}</span>
      </div>
    </div>

    {#if prestigeAvailable}
      <div class="prestige-gain">
        +{gain.toFixed(0)} prestige point{gain.toNumber() !== 1 ? 's' : ''}
      </div>
      {#if showConfirm}
        <div class="confirm-row">
          <p class="confirm-text">This will reset all cookies and buildings. Are you sure?</p>
          <div class="confirm-btns">
            <button class="btn-danger" onclick={handlePrestige}>Confirm Prestige</button>
            <button class="btn-cancel" onclick={() => showConfirm = false}>Cancel</button>
          </div>
        </div>
      {:else}
        <button class="btn-prestige" onclick={handlePrestige}>⭐ Prestige</button>
      {/if}
    {:else}
      <div class="prestige-locked">
        <div class="progress-bar-bg">
          <div
            class="progress-bar-fill"
            style="width: {Math.min(100, game.cookiesThisRun.div(PRESTIGE_THRESHOLD).mul(100).toNumber())}%"
          ></div>
        </div>
        <span class="progress-label">
          {formatDecimal(game.cookiesThisRun)} / {formatDecimal(PRESTIGE_THRESHOLD)}
        </span>
      </div>
    {/if}
  </div>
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

  .prestige-body {
    padding: 0.75rem 1rem;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .info-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 0.8rem;
    padding: 0.15rem 0;
  }

  .info-label {
    color: var(--color-text-muted);
  }

  .info-value {
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }

  .info-value.accent {
    color: var(--color-accent);
  }

  .prestige-gain {
    text-align: center;
    font-size: 1rem;
    font-weight: 700;
    color: #f0c040;
    padding: 0.25rem 0;
  }

  .btn-prestige {
    width: 100%;
    padding: 0.65rem;
    background: linear-gradient(135deg, #7c3aed, #4f46e5);
    border: none;
    border-radius: 0.5rem;
    color: white;
    font-size: 0.9rem;
    font-weight: 700;
    cursor: pointer;
    transition: opacity 0.15s, transform 0.1s;
  }

  .btn-prestige:hover {
    opacity: 0.9;
    transform: translateY(-1px);
  }

  .prestige-locked {
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
  }

  .progress-bar-bg {
    height: 8px;
    background: var(--color-surface-3);
    border-radius: 4px;
    overflow: hidden;
  }

  .progress-bar-fill {
    height: 100%;
    background: linear-gradient(90deg, var(--color-primary), var(--color-accent));
    border-radius: 4px;
    transition: width 0.5s ease;
  }

  .progress-label {
    font-size: 0.7rem;
    color: var(--color-text-muted);
    text-align: center;
    font-variant-numeric: tabular-nums;
  }

  .confirm-row {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .confirm-text {
    font-size: 0.78rem;
    color: var(--color-text-muted);
    text-align: center;
  }

  .confirm-btns {
    display: flex;
    gap: 0.5rem;
  }

  .btn-danger {
    flex: 1;
    padding: 0.5rem;
    background: #dc2626;
    border: none;
    border-radius: 0.4rem;
    color: white;
    font-size: 0.82rem;
    font-weight: 700;
    cursor: pointer;
  }

  .btn-cancel {
    flex: 1;
    padding: 0.5rem;
    background: var(--color-surface-3);
    border: 1px solid var(--color-border);
    border-radius: 0.4rem;
    color: var(--color-text);
    font-size: 0.82rem;
    cursor: pointer;
  }
</style>
