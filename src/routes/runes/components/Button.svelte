<script lang="ts">
	import { KoharuData } from "#lib/state.svelte.ts";
	let { amount } = $props();

	const OnClick = () => {
		KoharuData.magicBullet += Number(amount);
	}
</script>

<!-- Component -->
<button
	class = "btn-primary text-primary"
	onclick = { OnClick }
>
	Charge Magic by { amount }
</button>