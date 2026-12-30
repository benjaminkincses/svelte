<script>
	let value = $state();
	let attrs = {};
</script>

<select bind:value defaultValue="a">
	<option {...{ value: undefined, disabled: true }}>Choose...</option>
	<option value="a">A</option>
	<option value="b">B</option>
</select>

<select {...attrs}>
	<option {...{ value: undefined, disabled: true }}>Choose...</option>
	<option value="a">A</option>
	<option value="b" selected>B</option>
</select>

<p>{String(value)}</p>
