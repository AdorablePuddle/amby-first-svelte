<script lang="ts">
	import Button from "./components/Button.svelte";
	import { KoharuData } from "#lib/state.svelte.ts";

	let counter : number = $state(0);
	let numberList : number[] = $state([]);
	let sum : number = $derived(numberList.reduce((accumulator : number, value : number) => {
		return accumulator + value;
	}, 0))
	let timePassed = $state(0);
	let tickRate   = $state(1000);	

	// Section 1
	const countingButton = () => {
		counter += sum;
	}

	const resettingButton = () => {
		counter = 0;
	}

	// Section 2
	
	const addingNumberToList = () => {
		numberList.push(numberList.length + 1);
	}

	const resetNumberList = () => {
		numberList = [];
	}

	// Section 3

	$effect(() => {
		const interval = setInterval(() => {
			timePassed += 1;
		}, Math.round(tickRate));

		return () => {
			clearInterval(interval);
		}
	})

	const fastTime = () => {
		tickRate /= 2;
	}

	const slowTime = () => {
		tickRate *= 2;
	}

	const resetTime = () => {
		tickRate = 1000;
	}

	const biteTheDust = () => {
		tickRate = 1000;
		timePassed = 0;
	}
</script>

<!-- Main function -->
<div class = "page-primary">
	<div class = "template-box">
		<div class = "text-primary">
			<p>Counter: { counter } (+{sum} on next tick).</p>
		</div>
		<div class = "flex-hbox text-primary">
			<button 
				class = "btn-primary"
				onclick = { countingButton }
			>
				Tick
			</button>
			<button 
				class = "btn-primary"
				onclick = { resettingButton }
			>
				Reset
			</button>
		</div>
	</div>
	<div class = "template-box">
		<div class = "text-primary">
			<p>List: { numberList }</p>
		</div>
		<div class = "flex-hbox text-primary">
			<button 
				class = "btn-primary"
				onclick = { addingNumberToList }
			>
				Add to list
			</button>
			<button 
				class = "btn-primary"
				onclick = { resetNumberList }
			>
				Reset
			</button>
		</div>
	</div>
	<div class = "template-box">
		<div class = "text-primary">
			<p>Time Passed: ~{ timePassed } seconds</p>
		</div>
		<div class = "text-primary">
			<p>Made In Heaven Control:</p>
			<div class = "flex-hbox">
				<button
					class = "btn-primary"
					onclick = { slowTime }
				>
					Slowing time
				</button>
				<button
					class = "btn-primary"
					onclick = { resetTime }
				>
					Normal time
				</button>
				<button
					class = "btn-primary"
					onclick = { fastTime }
				>
					Hasten time
				</button>
			</div>
			<button
				class = "btn-primary"
				onclick = { biteTheDust }
			>
				Bite The Dust
			</button>
		</div>
	</div>
	<div class = "template-box">
		<div class = "text-primary">
			<p>Koharu Magic Count: { KoharuData.magicBullet }</p>
		</div>
		<div class = "flex-hbox">
			<Button amount = 1/>
			<Button amount = 2/>
			<Button amount = 3/>
			<Button amount = 4/>
			<Button amount = 5/>
			<Button amount = 6/>
		</div>
	</div>
</div>