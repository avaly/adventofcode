import { strictEqual } from 'node:assert';

import { sample, testsFor } from '../../utils/tests.ts';

testsFor(['2026', '01'], (day, { part1, part2 }) => {
	sample(day, (input) => {
		strictEqual(part1(input), 186276);
		strictEqual(part2(input), 193050);
	});
});
