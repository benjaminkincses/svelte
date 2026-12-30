<script>
	let { test = $bindable() } = $props();

	const test2 = `${test}2`;
</script>

<p>{test}</p>
<p>{test2}</p>
