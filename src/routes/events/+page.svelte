<script lang="ts">
    import BigRedButton from "./components/BigRedButton.svelte";
    import SteppingButton from "./components/SteppingButton.svelte";

	let mouse = $state({x: 0, y: 0});
	let ctr = $state(0);
	const buttons = $state([
		0, 0, 0, 0
	]);
	const buttonMax = 16;
</script>

<!-- Main function -->
<div class = "page-primary">
	<!-- svelte-ignore a11y_no_static_element_interactions -->
	<div class = "template-box h-135"	onmousemove={(event) => {
		mouse.x = event.clientX;
		mouse.y = event.clientY;
	}}>
		<div class = "flex-hbox">
			<p class = "text-primary">
				Current mouse position: ({mouse.x}; {mouse.y}) 
			</p>
		</div>
	</div>
	<div class = "template-box">
		<!-- svelte-ignore a11y_no_static_element_interactions -->
		<div class = "flex-vbox gap-2" onkeydown = {(event) => alert(`<div> ${event}`)} >
			<p class = "text-primary">Bubbling Event Handler</p>
			<input class = "text-primary rounded-xl border-2" onkeydown = {(event) => alert(`<input> ${event}`)} />
		</div>
	</div>
	<div class = "template-box">
		<div class = "flex-vbox gap-2" onkeydowncapture = {(event) => alert(`<div> ${event}`)} >
			<p class = "text-primary">Capture Event Handler</p>
			<input class = "text-primary rounded-xl border-2" onkeydowncapture = {(event) => alert(`<input> ${event}`)} />
		</div>
	</div>
	<div class = "template-box">
		<p class = "text-primary">
			Current Counter: {ctr}
		</p>
		{#each buttons as button}
			<div class = "flex-hbox">
				<SteppingButton increment = {() => {ctr += button}} decrement = {() => {ctr -= button}} amount = {button}/>
			</div>
		{/each}
	</div>
	<div class = "template-box">
		<div class = "flex-hbox">
			<BigRedButton onclick = {(e) => {
				const idx = Math.floor(Math.random() * buttons.length);
				buttons[idx] = (buttons[idx] + Math.floor(Math.random() * 15) + 1) % buttonMax;
			}}>Shuffle</BigRedButton>
		</div>
	</div>
</div>