import { flushSync } from 'svelte';
import { ok, test } from '../../test';

export default test({
	mode: ['client'],

	async test({ assert, target }) {
		const select = target.querySelector('select');
		const p = target.querySelector('p');
		ok(select);
		ok(p);

		/** @param {number} index */
		const choose = (index) => {
			flushSync(() => {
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
