import { ok, test } from '../../test';

export default test({
	mode: ['client'],

	test({ assert, target }) {
		const [bound, unbound] = target.querySelectorAll('select');
		const p = target.querySelector('p');
		ok(p);

		assert.equal(bound.selectedIndex, 1);
		assert.equal(p.textContent, 'a');
		assert.equal(unbound.selectedIndex, 2);
	}
});
