type Barcode = string[];
type Data = Barcode[];

function parse(input: string[], part2: boolean = false): Data {
	const data: Data = [];

	for (const line of input) {
		data.push(line.split(''));
	}

	if (!part2) {
		return data;
	}

	return [data.reduce((acc, item) => [...acc, ...item], [])];
}

function detect(barcode: Barcode, size: number): boolean {
	let instructions = [];
	for (let i = 0; i < size; i++) {
		instructions.push('');
	}
	const repeats = Math.ceil(barcode.length / size);

	for (let r = 0; r < repeats; r++) {
		for (let i = 0; i < size; i++) {
			const index = r * size + i;
			if (index >= barcode.length) {
				break;
			}
			const item = barcode[index];
			if (item === '?') {
			} else if (!instructions[i].length) {
				instructions[i] = item;
			} else if (instructions[i].length && item !== instructions[i]) {
				return false;
			}
		}
	}

	return true;
}

function solveFast(barcode: Barcode): number {
	for (let size = 1; size < barcode.length + 1; size++) {
		if (detect(barcode, size)) {
			return size;
		}
	}
	return Infinity;
}

function solve(data: Data, part2: boolean = false): number {
	return data.reduce((acc, barcode) => acc + solveFast(barcode), 0);
}

export function part1(input: string[]): number {
	return solve(parse(input));
}

export function part2(input: string[]): number {
	return solve(parse(input, true), true);
}
