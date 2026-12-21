<script lang="ts">
	let { increment, decrement, amount } = $props();
</script>

<!-- Component -->
<button class = "btn-primary text-primary" onclick = {decrement}>-{amount}</button>
<button class = "btn-primary text-primary" onclick = {increment}>+{amount}</button>