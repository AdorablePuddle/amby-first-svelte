<script lang="ts">
	import breadImg from "#lib/assets/bread.svg";
	import Food from "./components/Food.svelte";
	import { foodies } from "#lib/state.svelte.ts";
    import { ApiError } from "#lib/error.ts";

	let breadCount = $state(0);

	const eatBread = () => {
		breadCount += 1;
	}

	const resetBread = () => {
		breadCount = 0;
	}

	let foods = $state([
		{ id : 0,  name : "cake" },
		{ id : 1,  name : "hamburger" },
		{ id : 2,  name : "hamburger" },
		{ id : 3,  name : "pizza" },
		{ id : 4,  name : "pizza" },
		{ id : 5,  name : "pizza" },
		{ id : 6,  name : "pizza" },
		{ id : 7,  name : "cookie" },
		{ id : 8,  name : "cookie" },
		{ id : 9,  name : "cookie" },
		{ id : 10, name : "cookie" },
		{ id : 11, name : "cookie" },
		{ id : 12, name : "cookie" },
		{ id : 13, name : "cookie" },
		{ id : 14, name : "cookie" },
	])

	const eatFood = () => {
		const removed = foods.pop();
		if (removed !== undefined) {
			breadCount += Number(foodies[removed.name].point);
		}
	}

	type DiceResult = {
		value: number
	};

	const rollDice = async (faces = 6): Promise<DiceResult> => {
		const result = await fetch(`/api/dice?faces=${faces}`);
		const body = await result.json();

		if (!result.ok || !body.success) {
			throw new ApiError(body.error?.status ?? 500, body.error?.code ?? "Internal Server Error", body.error?.message ?? "Roll failed for unknown reason.");
		}

		return body.data;
	}

	let dicePromise = $state<Promise<DiceResult> | null>(null);

	const diceFaces = [
		4, 6, 8, 10, 12, 20, 100
	]
</script>

<!-- Main function -->
<div class = "page-primary">
	<div class = "template-box h-12">
		<div class = "flex-hbox">
			{#each { length: breadCount }}
			<img 
				class = "transition duration-200 ease-out w-10 mx-1 hover:rotate-360"
				src = { breadImg } 
				alt = "A bread loaf" 
			/>
			{/each}
		</div>
	</div>
	<div class = "template-box">
		<div class = "flex-hbox">
			<button
				class = "btn-primary text-primary w-75"
				onclick = { eatBread }
				disabled = { breadCount >= 30 }
				aria-disabled = { breadCount >= 30? "true" : "false" }
			>
				You have eaten { breadCount } bread{ breadCount == 1? "" : "s" } in your life.
			</button>
			<button
				class = "btn-primary text-primary w-50"
				onclick = { resetBread }
			>
				Puke out all the bread.
			</button>
		</div>
		{#if breadCount >= 5 && breadCount < 15}
		<div class = "text-primary">
			<p>Your stomach is feeling somewhat full.</p>
		</div>
		{:else if breadCount >= 15 && breadCount < 25}
		<div class = "text-primary">
			<p>Okay I think that is enough bread.</p>
		</div>
		{:else if breadCount >= 25 && breadCount < 30}
		<div class = "text-primary">
			<p>I don't think you can take any more bread at once~</p>
		</div>
		{:else if breadCount >= 30}
		<div class = "text-primary">
			<p>Ough...............................................................</p>
		</div>
		{:else}
		<div class = "text-primary">
			<p>Hungy.</p>
		</div>
		{/if}
	</div>
	<div class = "template-box">
		<div class = "flex-hbox h-10">
			{#each foods as food (food.id)}
				<Food name = {food.name} selected = { food.id === foods.length - 1 }/>
			{/each}
		</div>
		<div class = "flex-hbox mt-5">
			<button
					class = "btn-primary text-primary w-75"
					onclick = { eatFood }
					disabled = { breadCount >= 30 }
					aria-disabled = { breadCount >= 30? "true" : "false" }
			>
				Consume something from your pocket?
			</button>
		</div>
	</div>
	<div class = "template-box">
		<div class = "flex-hbox">
			{#each diceFaces as dice (dice)}
				<button
					class = "btn-primary text-primary w-15 h-15 content-center"
					onclick = { () => dicePromise = rollDice(dice) }
				>
					D{dice}
				</button>
			{/each}
		</div>
		<div class = "flex-hbox">
			{#if dicePromise}
				{#await dicePromise}
					<p class = "text-primary">Rolling...</p>
				{:then result} 
					<p class = "text-primary">{result.value}</p>
				{:catch error}
					<p class = "text-primary">{error.code}: {error.message}</p>
				{/await}
			{/if}
		</div>
	</div>
</div>