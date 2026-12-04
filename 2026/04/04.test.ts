import { strictEqual } from 'node:assert';

import { cases, sample, testsFor } from '../../utils/tests.ts';

testsFor(['2026', '04'], (day, { part1, part2 }) => {
	// prettier-ignore
	cases(
		day,
		[
			[['rgbrgbrgbr'], 3],
			[['?rv'], 2],
			[['o??v???y'], 5],
			[['??bg?v??'], 4],
			[['??b?????'], 1],
			[['???'], 1],
			[['rrv'], 3],
		],
		(input, output) => {
			strictEqual(part1(input), output);
		},
	);

	sample(day, (input) => {
		strictEqual(part1(input), 16);
	});

	sample(
		day,
		(input) => {
			strictEqual(part2(input), 16);
		},
		'sample2',
	);
});
