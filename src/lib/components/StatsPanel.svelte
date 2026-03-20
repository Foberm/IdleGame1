<script lang="ts">
  import { game } from '../engine/gameState.svelte';
  import { formatDecimal } from '../engine/bignum';
  import { saveGame, deleteSave } from '../engine/saveLoad';

  function formatTime(ms: number): string {
    const s = Math.floor(ms / 1000);
    const m = Math.floor(s / 60);
    const h = Math.floor(m / 60);
    if (h > 0) return `${h}h ${m % 60}m`;
    if (m > 0) return `${m}m ${s % 60}s`;
    return `${s}s`;
  }

  function handleSave() {
    saveGame();
    game.addNotification('Game saved!', 'info');
  }

  let confirmReset = $state(false);

  function handleReset() {
    if (!confirmReset) { confirmReset = true; return; }
    deleteSave();
    game.reset();
    confirmReset = false;
    game.addNotification('Save deleted. Starting fresh!', 'info');
  }
</script>

<div class="panel">
  <h2 class="panel-title">Statistics</h2>
  <div class="stats-body">
    <div class="info-row">
      <span class="info-label">All-time cookies</span>
      <span class="info-value">{formatDecimal(game.totalCookies)}</span>
    </div>
    <div class="info-row">
      <span class="info-label">Play time</span>
      <span class="info-value">{formatTime(game.totalPlayTime)}</span>
    </div>
    <div class="info-row">
      <span class="info-label">Buildings owned</span>
      <span class="info-value">{Object.values(game.buildings).reduce((a, b) => a + b, 0)}</span>
    </div>
    <div class="info-row">
      <span class="info-label">Upgrades purchased</span>
      <span class="info-value">{game.upgrades.size}</span>
    </div>

    <div class="action-row">
      <button class="btn-save" onclick={handleSave}>💾 Save</button>
      {#if confirmReset}
        <button class="btn-reset-confirm" onclick={handleReset}>Confirm Reset</button>
        <button class="btn-cancel" onclick={() => confirmReset = false}>Cancel</button>
      {:else}
        <button class="btn-reset" onclick={handleReset}>🗑️ Reset</button>
      {/if}
    </div>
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

  .stats-body {
    padding: 0.75rem 1rem;
    display: flex;
    flex-direction: column;
    gap: 0.3rem;
  }

  .info-row {
    display: flex;
    justify-content: space-between;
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

  .action-row {
    display: flex;
    gap: 0.5rem;
    margin-top: 0.5rem;
  }

  .btn-save {
    flex: 1;
    padding: 0.5rem;
    background: var(--color-primary);
    border: none;
    border-radius: 0.4rem;
    color: white;
    font-size: 0.82rem;
    font-weight: 600;
    cursor: pointer;
    transition: opacity 0.15s;
  }

  .btn-save:hover { opacity: 0.85; }

  .btn-reset {
    padding: 0.5rem 0.75rem;
    background: var(--color-surface-3);
    border: 1px solid var(--color-border);
    border-radius: 0.4rem;
    color: var(--color-text-muted);
    font-size: 0.82rem;
    cursor: pointer;
  }

  .btn-reset-confirm {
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
    padding: 0.5rem 0.75rem;
    background: var(--color-surface-3);
    border: 1px solid var(--color-border);
    border-radius: 0.4rem;
    color: var(--color-text);
    font-size: 0.82rem;
    cursor: pointer;
  }
</style>
