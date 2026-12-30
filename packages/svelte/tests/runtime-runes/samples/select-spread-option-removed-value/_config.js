import { flushSync } from 'svelte';
import { ok, test } from '../../test';

export default test({
	mode: ['client'],

	test({ assert, target }) {
		const select = target.querySelector('select');
		const button = target.querySelector('button');
		const p = target.querySelector('p');
		ok(select);
		ok(button);
		ok(p);

		assert.equal(select.selectedIndex, -1);
		assert.equal(p.textContent, 'null');

		flushSync(() => {
			button.click();
		});

		const option = select.options[0];
		assert.equal(option.textContent, 'London');
		assert.equal(option.value, 'London');
		assert.equal(select.selectedIndex, -1);
		assert.equal(p.textContent, 'null');

		flushSync(() => {
			select.selectedIndex = 0;
			select.dispatchEvent(new Event('change', { bubbles: true }));
		});

		assert.equal(p.textContent, 'London');
	}
});
