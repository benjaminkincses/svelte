import { flushSync } from 'svelte';
import { test } from '../../test';

export default test({
	mode: ['client'],

	async test({ assert, target }) {
		const select = target.querySelector('select');
		const p = target.querySelector('p');

		const choose = (index) => {
			flushSync(() => {
				// @ts-expect-error jsdom typing
				select.selectedIndex = index;
				select.dispatchEvent(new InputEvent('change', { bubbles: true }));
			});
		};

		choose(0);
		assert.equal(p.textContent.trim().replace(/\s+/g, ' '), 'selected: undefined');

		choose(1);
		assert.equal(p.textContent.trim().replace(/\s+/g, ' '), 'selected: null');

		choose(2);
		assert.equal(p.textContent.trim().replace(/\s+/g, ' '), 'selected: a');
	}
});
