import Coords from '../../utils/Coords.ts';
import Matrix from '../../utils/Matrix.ts';

type Data = Matrix<string>;

const TREE = '#';

function parse(input: string[], part2: boolean = false): Data {
	return Matrix.toStringMatrix(input);
}

function solve(data: Data, part2: boolean = false): number {
	let result = 0;
	let seen = new Set<string>();

	for (const { coords: point1, value: value1 } of data) {
		for (const { coords: point2, value: value2 } of data) {
			if (value1 !== TREE || value2 !== TREE || point1.equal(point2)) {
				continue;
			}

			const diffX = point2.x - point1.x;
			const diffY = point2.y - point1.y;

			if (!part2 && diffY !== 0) {
				continue;
			}

			const point3 = Coords.raw(point2.x - diffY, point2.y + diffX);
			const point4 = Coords.raw(point1.x - diffY, point1.y + diffX);

			if (
				data.inBounds(point3) &&
				data.inBounds(point4) &&
				data.get(point3) === TREE &&
				data.get(point4) === TREE &&
				Coords.manhattanDistance(point1, point2) &&
				Coords.manhattanDistance(point2, point3) &&
				Coords.manhattanDistance(point3, point4) &&
				Coords.manhattanDistance(point4, point1)
			) {
				const points = [point1, point2, point3, point4];

				points.sort((a, b) => (a.x === b.x ? a.y - b.y : a.x - b.x));

				const id = points.map((point) => point.toString()).join('-');

				if (!seen.has(id)) {
					result++;
					seen.add(id);
				}
			}
		}
	}

	return result;
}

export function part1(input: string[]): number {
	return solve(parse(input));
}

export function part2(input: string[]): number {
	return solve(parse(input, true), true);
}
