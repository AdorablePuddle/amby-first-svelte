<script lang="ts">
	import ButtonRouter from "#lib/components/ButtonRouter.svelte";

	let cute_girl = "Amby"
	let img_src = "https://static2.klipy.com/ii/4493325008d34b7bf8cd6813cd5c1619/33/1a/vmBmVg5K1bNPBz2lj.gif";
	let img_alt = "Fox girl swishing tail.";
</script>

<!-- Main function -->
<div class = "page-primary">
	<div class = "font-mono text-center">
		<h1>Hello {cute_girl}.</h1>
	</div>
	<div class = "font-mono text-center">
		<p>This page is for archival of everything I had implemented in Svelte. It should be helpful for looking back.</p>
	</div>
	<div class = "flex justify-center">
		<img src = {img_src} alt = {img_alt}/>
	</div>
	<div class = "flex flex-row justify-center">
		<ButtonRouter route = "/runes" label = "Goto rune page"/>
		<ButtonRouter route = "/logics" label = "Goto logic page"/>
		<ButtonRouter route = "/events" label = "Goto event page"/>
		<ButtonRouter route = "/bindings" label = "Goto binding page"/>
	</div>
</div>