<script lang="ts">
	import { foodies } from "#lib/state.svelte.ts";

	let { name, selected } = $props();
	// svelte-ignore state_referenced_locally
	const sprite : string | number = foodies[name].sprite;
</script>

<!-- Component -->
<p class = "text-primary text-3xl">
	{#if selected}
		[ {sprite} ]
	{:else}
		{sprite}
	{/if}
</p>