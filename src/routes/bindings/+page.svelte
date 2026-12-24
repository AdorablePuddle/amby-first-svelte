<script lang="ts">
	let crestName = $state("the Hunter");

	let isGirl = $state(false);
</script>

<!-- Main function -->
<div class = "page-primary">
	<div class = "template-box gap-3">
		<label class = "flex-hbox items-center gap-3">
			<p class = "text-primary">Crest name:</p> 
			<input 
				class = "text-primary rounded-xl"
				bind:value= {crestName}
			/>
		</label>
		<p class = "text-primary font-bold text-4xl">
			Hornet binds the Crest of {crestName}
		</p>
	</div>
	<div class = "template-box">
		<label class = "flex-hbox items-center gap-3">
			<p class = "text-primary">Are you a girl?</p>
			<input 
				class = "text-primary rounded-xl"
				type = "checkbox"
				bind:checked= {isGirl}
			/>
		</label>
		{#if isGirl}
			<p class = "text-primary">You are a girl! You may pass.</p>
		{:else}
			<p class = "text-primary text-red-800 font-bold">You must be a girl to sign up to this service.</p>
		{/if}
	</div>
	<div class = "template-box">
		
	</div>
</div>