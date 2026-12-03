import { strictEqual } from 'node:assert';

import { sample, testsFor } from '../../utils/tests.ts';

testsFor(['2026', '03'], (day, { part1, part2 }) => {
	sample(day, (input) => {
		strictEqual(part1(input), 5);
		strictEqual(part2(input), 6);
	});

	sample(
		day,
		(input) => {
			strictEqual(part1(input), 30);
		},
		'sample2',
	);

	sample(
		day,
		(input) => {
			strictEqual(part2(input), 6);
		},
		'sample3',
	);

	sample(
		day,
		(input) => {
			strictEqual(part2(input), 5);
		},
		'sample4',
	);
});
