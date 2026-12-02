import { strictEqual } from 'node:assert';

import { cases, sample, testsFor } from '../../utils/tests.ts';

testsFor(['2026', '02'], (day, { part1, part2 }) => {
	// prettier-ignore
	cases(
		day,
		[
			[['obbvb'], 16],
			[['roygbv'], 11],
			[['vbgyor'], 30],
			[['vvvvvv'], 35],
		],
		(input, output) => {
			strictEqual(part1(input), output);
		},
	);

	// prettier-ignore
	cases(
		day,
		[
			[['rybryb'], 32],
			[['vrvbvg'], 33],
			[['groovyyoyo'], 55],
			[['roygbvroygbvroygbv'], 103],
		],
		(input, output) => {
			strictEqual(part2(input), output);
		},
	);

	// sample(day, (input) => {
	// 	strictEqual(part1(input), 0);
	// 	// strictEqual(part2(input), 0);
	// });
});
