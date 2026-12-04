import fs from 'node:fs';

function solution(sort: 'asc' | 'desc') {
  fs.readFile('day01/input.txt', 'utf8', (err, fileContent) => {
    if (err) {
      console.error('Error reading file:', err);
      return;
    }
    const elements = fileContent.split('\n').filter(Boolean);

    const map = elements.reduce((previous, current) => {
      if (!previous.has(current)) {
        previous.set(current, 1);
      } else {
        previous.set(current, previous.get(current)! + 1);
      }
      return previous;
    }, new Map<string, number>());

    const compareFn =
      sort === 'asc'
        ? (a: number, b: number) => b - a
        : (a: number, b: number) => a - b;

    const itemsSorted = [...map.entries()].sort((itemA, itemB) =>
      compareFn(itemA[1], itemB[1]),
    );

    const top3 = itemsSorted.slice(0, 3);
    console.log('top3:', top3);

    const solution = top3.reduce(
      (previous, current) => previous * Number(current[0]),
      1,
    );
    console.log('solution:', solution);
  });
}

// Part1
solution('asc');

// Part2
solution('desc');
