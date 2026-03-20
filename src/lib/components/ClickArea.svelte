<script lang="ts">
  import { clickCookie } from '../engine/gameLoop';
  import { game } from '../engine/gameState.svelte';

  let clicking = $state(false);
  let floaties = $state<Array<{ id: number; x: number; y: number; value: string }>>([]);
  let floatCounter = 0;

  function handleClick(e: MouseEvent | TouchEvent) {
    clicking = true;
    setTimeout(() => (clicking = false), 120);

    clickCookie();

    // Spawn floating number
    let x: number, y: number;
    if (e instanceof TouchEvent) {
      const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
      x = e.touches[0].clientX - rect.left;
      y = e.touches[0].clientY - rect.top;
    } else {
      const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
      x = e.clientX - rect.left;
      y = e.clientY - rect.top;
    }

    const id = ++floatCounter;
    const value = `+${game.cookiesPerClick.toFixed(1)}`;
    floaties = [...floaties, { id, x, y, value }];
    setTimeout(() => {
      floaties = floaties.filter(f => f.id !== id);
    }, 900);
  }
</script>

<div class="click-area-wrapper">
  <button
    class="cookie-btn"
    class:clicking
    onclick={handleClick}
    aria-label="Click to bake cookies"
  >
    <span class="cookie-emoji">🍪</span>
    <div class="cookie-glow"></div>
  </button>

  {#each floaties as f (f.id)}
    <span class="floatie" style="left:{f.x}px; top:{f.y}px">{f.value}</span>
  {/each}
</div>

<style>
  .click-area-wrapper {
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 1.5rem 0;
  }

  .cookie-btn {
    position: relative;
    width: clamp(100px, 25vw, 160px);
    height: clamp(100px, 25vw, 160px);
    background: none;
    border: none;
    cursor: pointer;
    padding: 0;
    border-radius: 50%;
    transition: transform 0.1s ease;
    user-select: none;
    -webkit-user-select: none;
    touch-action: manipulation;
  }

  .cookie-emoji {
    font-size: clamp(4rem, 12vw, 7rem);
    display: block;
    line-height: 1;
    filter: drop-shadow(0 4px 16px rgba(245,158,11,0.4));
    transition: transform 0.1s ease, filter 0.1s ease;
  }

  .cookie-glow {
    position: absolute;
    inset: -8px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(245,158,11,0.15) 0%, transparent 70%);
    pointer-events: none;
    opacity: 0;
    transition: opacity 0.15s ease;
  }

  .cookie-btn:hover .cookie-glow {
    opacity: 1;
  }

  .cookie-btn.clicking .cookie-emoji {
    transform: scale(0.88);
    filter: drop-shadow(0 2px 8px rgba(245,158,11,0.6));
  }

  .cookie-btn:active .cookie-emoji {
    transform: scale(0.88);
  }

  .floatie {
    position: absolute;
    pointer-events: none;
    font-size: 0.9rem;
    font-weight: 700;
    color: var(--color-secondary);
    animation: floatUp 0.9s ease-out forwards;
    white-space: nowrap;
    transform: translateX(-50%);
    text-shadow: 0 1px 4px rgba(0,0,0,0.5);
  }

  @keyframes floatUp {
    0%   { opacity: 1; transform: translateX(-50%) translateY(0); }
    100% { opacity: 0; transform: translateX(-50%) translateY(-60px); }
  }
</style>
