import fs from 'node:fs';

const loop = 'roygbv';
const rearranged = 'rvbgyo';

// TODO: Utiliser modulo ?
function positiveModulo(number: number, divisor: number): number {
  return ((number % divisor) + divisor) % divisor;
}

function rearranger(input: string): string {
  return input
    .split('')
    .sort((a, b) => rearranged.indexOf(a) - rearranged.indexOf(b))
    .join('');
}

export function solution() {
  fs.readFile('day02/input.txt', 'utf8', (err, fileContent) => {
    if (err) {
      console.error('Error reading file:', err);
      return;
    }

    let distance = 0;
    let index = 0;
    const arrangedContent = rearranger(fileContent);
    for (const input of arrangedContent) {
      const nextIndex = loop.indexOf(input);

      // TODO: Utiliser modulo ?
      const gap = nextIndex - index;
      if (gap > 0) {
        distance += gap;
      } else {
        distance += loop.length + gap;
      }
      console.log(
        `step: ${input}, nextIndex: ${nextIndex}, index: ${index}, distance: ${distance}`,
      );
      index = nextIndex;
    }
    console.log(`distance: ${distance}`);
  });
}

solution();
// console.log('rearranger rybryb', rearranger('rybryb'));
// console.log('rearranger vrvbvg', rearranger('vrvbvg'));
