<script lang="ts">
  import { game } from '../engine/gameState.svelte';
</script>

<div class="notif-container" aria-live="polite">
  {#each game.notifications as n (n.id)}
    <div class="notif notif-{n.type}">
      {#if n.type === 'upgrade'}🔼
      {:else if n.type === 'prestige'}⭐
      {:else}ℹ️{/if}
      <span>{n.message}</span>
    </div>
  {/each}
</div>

<style>
  .notif-container {
    position: fixed;
    bottom: 1.5rem;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
    z-index: 100;
    pointer-events: none;
    align-items: center;
    width: min(90vw, 380px);
  }

  .notif {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.6rem 1rem;
    border-radius: 0.6rem;
    font-size: 0.82rem;
    font-weight: 500;
    backdrop-filter: blur(8px);
    box-shadow: var(--shadow-card);
    animation: slideUp 0.3s ease-out;
    width: 100%;
  }

  .notif-info {
    background: rgba(30, 30, 46, 0.95);
    border: 1px solid var(--color-border);
    color: var(--color-text);
  }

  .notif-upgrade {
    background: rgba(16, 185, 129, 0.15);
    border: 1px solid var(--color-accent);
    color: var(--color-text);
  }

  .notif-prestige {
    background: rgba(124, 58, 237, 0.2);
    border: 1px solid #7c3aed;
    color: var(--color-text);
  }

  @keyframes slideUp {
    from { opacity: 0; transform: translateY(10px); }
    to   { opacity: 1; transform: translateY(0); }
  }
</style>
