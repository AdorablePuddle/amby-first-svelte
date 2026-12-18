<script lang="ts">
	let mouse = $state({x: 0, y: 0});
</script>

<!-- Main function -->
<div class = "page-primary">
	<!-- svelte-ignore a11y_no_static_element_interactions -->
	<div class = "template-box w-240 h-135"	onmousemove={(event) => {
		mouse.x = event.clientX;
		mouse.y = event.clientY;
	}}>
		<div class = "flex-hbox">
			<p>
				Current mouse position: ({mouse.x}; {mouse.y}) 
			</p>
		</div>
	</div>
</div>