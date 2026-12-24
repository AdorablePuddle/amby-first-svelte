<script lang="ts">
	let testerName = $state("");
	let testerAge  = $state(0);
	let letYeSinsBeJudged = $state(false);
	// -------------------------------------------------------------

	const commonAmbyNoises = [
		{ id: 1, text: "awawa" },
		{ id: 2, text: "meow" },
		{ id: 3, text: "bweh" },
	];
	let noiseSelected = $state();

	const genders = [
		{ id: 1, text: "Male" },
		{ id: 2, text: "Female" },
		{ id: 3, text: "Non-binary" },
		{ id: 4, text: "Agender" },
		{ id: 5, text: "My dear sir, there are individuals roaming the streets of Fallen London at this very moment with the faces of squid! Squid! Do you ask them their gender? And yet you waste our time asking me trifling and impertinent questions about mine? It is my own business, sir, and I bid you good day." },
	]

	let genderSelected = $state();
</script>

<!-- Main function -->
<div class = "page-primary">
	<form class = "template-box gap-3">
		<h1 class = "font-sans text-3xl font-bold italic text-center">Amby Vibe Checking Form</h1>
		<label class = "form-question">
			<p class = "form-label">What's your name?</p>
			<input 
				class = "form-input"
				bind:value= {testerName}
			/>
		</label>
		<label class = "form-question">
			<p class = "form-label">How old are you?</p>
			<div class = "flex flex-2 flex-row gap-5">
				<p class = "text-primary text-xl">{testerAge}</p>
				<input
					class = "w-full"
					type = "range"
					bind:value= {testerAge}
					min = "0"
					max = "150"
				>
			</div>
		</label>
		<label class = "form-question">
			<p class = "form-label">
				Do you agree that your information will likely be consumed and digested and will go nowhere that you'd prefer? (We promise we won't sell it but Amby will judge your sins.)
			</p>
			<div class = "flex flex-2 justify-center">
				<input 
					class = "form-checkbox"
					type = "checkbox"
					bind:checked= {letYeSinsBeJudged}
				/>
			</div>
		</label>
		{#if letYeSinsBeJudged}
			<p class = "text-info text-center">Your result will be saved.</p>
		{:else}
			<p class = "text-error text-center">Your result will not be saved.</p>
		{/if}
	</form>
	<form class = "template-box gap-3">
		<label class = "form-question">
			<p class = "form-label">Select your gender</p>
			<div class = "flex flex-2 flex-col gap-1">
				{#each genders as gender (gender.id)}
					<div class = "flex flex-row gap-2 items-center">
						<input 
							class = "form-radio"
							type = "radio"
							name = "gender"
							value = {gender.id}
							bind:group= {genderSelected}
						/>
						<p class = "font-mono">{gender.text}</p>
					</div>
				{/each}
			</div>
		</label>
		<label class = "form-question">
			<p class = "form-label">Select one of these common Amby noises:</p>
			<select 
				class = "form-input"
				bind:value= {noiseSelected}
			>
				{#each commonAmbyNoises as noise(noise.id)}
					<option
						class = "text-primary"
					>
						{noise.text}
					</option>
				{/each}
			</select>
		</label>
	</form>
</div>