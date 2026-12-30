<script>
	let options = [
		{ value: undefined, label: 'none' },
		{ value: null, label: 'nullish' },
		{ value: 'a', label: 'a' }
	];
	let selected = $state('a');
</script>

<select bind:value={selected}>
	{#each options as { value, label, ...rest }}
		<option {value} {...rest}>{label}</option>
	{/each}
</select>

<p>
	selected:
	{selected === undefined ? 'undefined' : selected === null ? 'null' : selected === '' ? 'empty-string' : String(selected)}
</p>
