<script>
	let { label, route } = $props();
</script>

<!-- Main Component -->
<a 
	class = "transition duration-100 border-2 rounded-md p-1 m-1 border-trans-blue bg-trans-blue hover:border-hover-trans-blue hover:bg-hover-trans-blue"
	href = { route }
>
	<h3>{ label }</h3>
</a>