type Button =
	| {
			type: 'append';
			value: number;
	  }
	| {
			type: 'multiply';
			value: number;
	  }
	| {
			type: 'divide';
			value: number;
	  }
	| {
			type: 'replace';
			from: number;
			to: number;
	  }
	| {
			type: 'oct';
	  }
	| {
			type: 'backspace';
	  };

type Data = Button[];

export function parse(input: string[]): Data {
	const data: Data = [];

	for (const button of input[0].split(' ')) {
		const content = button.substring(1).substring(0, button.length - 2);

		if (content === 'oct') {
			data.push({ type: 'oct' });
		} else if (content === 'bksp') {
			data.push({ type: 'backspace' });
		} else if (content.startsWith('*')) {
			data.push({
				type: 'multiply',
				value: parseInt(content.substring(1), 10),
			});
		} else if (content.startsWith('/')) {
			data.push({
				type: 'divide',
				value: parseInt(content.substring(1), 10),
			});
		} else if (content.includes('->')) {
			data.push({
				type: 'replace',
				from: parseInt(content.substring(0, 1), 10),
				to: parseInt(content.substring(3, 4), 10),
			});
		} else {
			data.push({
				type: 'append',
				value: parseInt(content, 10),
			});
		}
	}

	return data;
}

export function solveButtons(buttons: Data, initialValue: number = 0): number {
	let current = initialValue;

	for (const button of buttons) {
		const str = String(current);
		switch (button.type) {
			case 'append':
				current = current > 0 ? current * 10 + button.value : button.value;
				break;
			case 'multiply':
				current *= button.value;
				break;
			case 'divide':
				current = Math.floor(current / button.value);
				break;
			case 'replace':
				current = parseInt(str.replace(new RegExp(`${button.from}`, 'g'), `${button.to}`), 10);
				break;
			case 'oct':
				current = parseInt(current.toString(8), 10);
				break;
			case 'backspace':
				current = str.length === 1 ? 0 : parseInt(str.substring(0, str.length - 1), 10);
				break;
		}
	}

	return current;
}

function solve(data: Data, part2: boolean = false): number {
	const total = new Set<number>([]);
	const current = new Set<number>([0]);

	let presses = 0;
	do {
		const currentValues = [...current];
		current.clear();
		for (const value of currentValues) {
			for (const button of data) {
				const newValue = solveButtons([button], value);
				if (newValue < 10_000 && !total.has(newValue) && !currentValues.includes(newValue)) {
					current.add(newValue);
				}
			}
			total.add(value);
		}
		presses++;
	} while (part2 ? current.size : presses < 4);

	return [...total].reduce((acc, current) => acc + current, 0);
}

export function part1(input: string[]): number {
	return solve(parse(input));
}

export function part2(input: string[]): number {
	return solve(parse(input), true);
}
