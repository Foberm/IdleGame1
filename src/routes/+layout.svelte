<script lang="ts">
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';
	import { onMount, onDestroy } from 'svelte';
	import { startLoop, stopLoop } from '$lib/engine/gameLoop';
	import Notifications from '$lib/components/Notifications.svelte';

	let { children } = $props();

	onMount(() => startLoop());
	onDestroy(() => stopLoop());
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>Cookie Clicker</title>
</svelte:head>

{@render children()}
<Notifications />
