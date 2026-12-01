type Data = number[];

function parse(input: string[]): Data {
	const data: number[] = [];

	for (const line of input) {
		const a = parseInt(line, 10);
		data.push(a);
	}

	return data;
}

function solve(data: Data, part2: boolean = false): number {
	const counts = new Map<number, number>();

	for (const item of data) {
		counts.set(item, (counts.get(item) || 0) + 1);
	}

	const pairs = [...counts.entries()];

	pairs.sort((a, b) => (part2 ? a[1] - b[1] : b[1] - a[1]));

	return pairs
		.slice(0, 3)
		.map(([item]) => item)
		.reduce((acc, current) => acc * current, 1);
}

export function part1(input: string[]): number {
	return solve(parse(input));
}

export function part2(input: string[]): number {
	return solve(parse(input), true);
}
