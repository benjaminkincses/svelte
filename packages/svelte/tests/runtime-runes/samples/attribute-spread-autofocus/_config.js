import { flushSync } from 'svelte';
import { test } from '../../test';

export default test({
	async test({ assert, target }) {
		const input = target.querySelector('input');
		const button = target.querySelector('button');

		assert.equal(input?.autofocus, true);
		assert.equal(input?.hasAttribute('autofocus'), true);

		flushSync(() => {
			button?.click();
		});

		assert.equal(input?.autofocus, false);
		assert.equal(input?.hasAttribute('autofocus'), false);

		flushSync(() => {
			button?.click();
		});

		assert.equal(input?.autofocus, true);
		assert.equal(input?.hasAttribute('autofocus'), true);
	}
});
