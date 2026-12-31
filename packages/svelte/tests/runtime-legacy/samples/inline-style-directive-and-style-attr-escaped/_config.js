import { ok, test } from '../../test';

export default test({
	html: `
		<p style="content: &quot;a\\&quot;b; color: red&quot;; color: blue;"></p>
	`,

	test({ assert, target, window }) {
		const p = target.querySelector('p');
		ok(p);
		const styles = window.getComputedStyle(p);
		assert.equal(styles.color, 'rgb(0, 0, 255)');
		assert.include(styles.content, 'color: red');
	}
});
