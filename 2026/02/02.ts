const PATH = 'roygbv'.split('');
const DISTANCES = new Map<string, number>();

for (const [index1, waypoint1] of PATH.entries()) {
	for (const [index2, waypoint2] of PATH.entries()) {
		const distance =
			index1 === index2 ? 6 : index1 < index2 ? index2 - index1 : 6 - (index1 - index2);
		DISTANCES.set(`${waypoint1}-${waypoint2}`, distance);
	}
}

type Data = string[];

function parse(input: string[]): Data {
	return input[0].split('');
}

function solve(data: Data, part2: boolean = false): number {
	let result = 0;
	let current = 'r';

	const available = new Map<string, number>();
	for (const action of data) {
		available.set(action, (available.get(action) || 0) + 1);
	}

	while (part2 ? available.size : data.length) {
		let max = 0;
		let chosen = '';

		const possible = part2 ? [...available.keys()] : [data.shift() || ''];

		for (const action of possible) {
			const distance = DISTANCES.get(`${current}-${action}`) || 0;
			if (distance > max) {
				max = distance;
				chosen = action;
			}
		}

		if (part2) {
			if (available.get(chosen) === 1) {
				available.delete(chosen);
			} else {
				available.set(chosen, (available.get(chosen) || 0) - 1);
			}
		}

		result += max;
		current = chosen;
	}

	return result;
}

export function part1(input: string[]): number {
	return solve(parse(input));
}

export function part2(input: string[]): number {
	return solve(parse(input), true);
}
