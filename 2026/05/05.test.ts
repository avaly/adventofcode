import { strictEqual } from 'node:assert';

import { cases, sample, testsFor } from '../../utils/tests.ts';

// @ts-expect-error
testsFor(['2026', '05'], (day, { parse, part1, part2, solveButtons }) => {
	// prettier-ignore
	cases(
		day,
		[
			[['[9] [*9] [/2]'], 40],
			[['[9] [*9] [bksp]'], 8],
			[['[9] [*9] [1->9]'], 89],
			[['[9] [oct] [oct]'], 13],
		],
		(input, output) => {
			strictEqual(solveButtons(parse(input)), output);
		},
	);

	sample(day, (input) => {
		strictEqual(part1(input), 4268);
		strictEqual(part2(input), 35332647);
	});
});
