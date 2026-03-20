<script lang="ts">
	import ResourceDisplay from '$lib/components/ResourceDisplay.svelte';
	import ClickArea from '$lib/components/ClickArea.svelte';
	import BuildingPanel from '$lib/components/BuildingPanel.svelte';
	import UpgradePanel from '$lib/components/UpgradePanel.svelte';
	import PrestigePanel from '$lib/components/PrestigePanel.svelte';
	import StatsPanel from '$lib/components/StatsPanel.svelte';

	let activeTab = $state<'buildings' | 'upgrades' | 'prestige' | 'stats'>('buildings');
</script>

<div class="app">
  <!-- Left/Top: click area -->
  <aside class="click-col">
    <ResourceDisplay />
    <ClickArea />
  </aside>

  <!-- Right/Bottom: tabbed panel -->
  <main class="panel-col">
    <div class="tabs">
      <button class="tab" class:active={activeTab === 'buildings'} onclick={() => activeTab = 'buildings'}>🏗️ Buildings</button>
      <button class="tab" class:active={activeTab === 'upgrades'} onclick={() => activeTab = 'upgrades'}>🔼 Upgrades</button>
      <button class="tab" class:active={activeTab === 'prestige'} onclick={() => activeTab = 'prestige'}>⭐ Prestige</button>
      <button class="tab" class:active={activeTab === 'stats'} onclick={() => activeTab = 'stats'}>📊 Stats</button>
    </div>
    <div class="tab-content">
      {#if activeTab === 'buildings'}
        <BuildingPanel />
      {:else if activeTab === 'upgrades'}
        <UpgradePanel />
      {:else if activeTab === 'prestige'}
        <PrestigePanel />
      {:else}
        <StatsPanel />
      {/if}
    </div>
  </main>
</div>

<style>
  .app {
    display: flex;
    flex-direction: row;
    height: 100dvh;
    overflow: hidden;
  }

  /* Desktop: side-by-side */
  .click-col {
    width: 280px;
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
    border-right: 1px solid var(--color-border);
    background: var(--color-surface);
    overflow-y: auto;
  }

  .panel-col {
    flex: 1;
    display: flex;
    flex-direction: column;
    min-width: 0;
    background: var(--color-surface);
  }

  .tabs {
    display: flex;
    border-bottom: 1px solid var(--color-border);
    flex-shrink: 0;
    overflow-x: auto;
    scrollbar-width: none;
  }

  .tabs::-webkit-scrollbar { display: none; }

  .tab {
    flex: 1;
    padding: 0.7rem 0.5rem;
    background: none;
    border: none;
    border-bottom: 2px solid transparent;
    cursor: pointer;
    color: var(--color-text-muted);
    font-size: 0.75rem;
    font-weight: 600;
    white-space: nowrap;
    transition: color 0.15s, border-color 0.15s;
    min-width: max-content;
  }

  .tab:hover {
    color: var(--color-text);
  }

  .tab.active {
    color: var(--color-primary);
    border-bottom-color: var(--color-primary);
  }

  .tab-content {
    flex: 1;
    overflow-y: auto;
    padding: 0.75rem;
  }

  /* Mobile: stacked vertically, click area on top */
  @media (max-width: 600px) {
    .app {
      flex-direction: column;
    }

    .click-col {
      width: 100%;
      border-right: none;
      border-bottom: 1px solid var(--color-border);
      overflow-y: unset;
      flex-shrink: 0;
    }

    .panel-col {
      flex: 1;
      overflow: hidden;
    }
  }
</style>
