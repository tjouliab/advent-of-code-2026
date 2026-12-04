import { readFileSync } from 'node:fs';

const VALUES = {
  HASH: '#',
  POINT: '.',
} as const;

function isTree(str: string): str is typeof VALUES.HASH {
  return str === VALUES.HASH;
}

export function solutionPart1() {
  const input = readFileSync('day03/input.txt', 'utf8').trim();

  const lines = input.split('\n');
  const row = lines.length;
  const col = lines[0].length;

  let squareCounter = 0;
  for (let i = 0; i < row - 1; i++) {
    for (let j = 0; j < col - 1; j++) {
      const upLeft = lines[i][j];
      // console.log(`i,j: ${i},${j} - upLeft: ${upLeft}`);
      if (!isTree(upLeft)) continue;

      // Check same line on the right
      for (let jj = j + 1; jj < col; jj++) {
        const upRight = lines[i][jj];
        // console.log(`i,j: ${i},${jj} - upRight: ${upRight}`);
        if (!isTree(upRight)) continue;

        const ii = i + (jj - j);
        if (ii >= row) continue;

        const downLeft = lines[ii][j];
        // console.log(`i,j: ${ii},${j} - downLeft: ${downLeft}`);
        const downRight = lines[ii][jj];
        // console.log(`i,j: ${ii},${jj} - downRight: ${downRight}`);
        if (!isTree(downLeft) || !isTree(downRight)) continue;

        // All corners are trees
        squareCounter++;
      }
    }
  }
  console.log('squareCounter', squareCounter);
}

export function solutionPart2() {
  const input = readFileSync('day03/input.txt', 'utf8').trim();

  const lines = input.split('\n');
  const row = lines.length;
  const col = lines[0].length;

  let squareCounter = 0;
  for (let i = 0; i < row - 1; i++) {
    for (let j = 0; j < col - 1; j++) {
      const upLeft = lines[i][j];
      if (!isTree(upLeft)) continue;
      
      // Check every other tree of the grid
      for (let ii = i; ii < row; ii++) {
        for (let jj = j + 1; jj < col; jj++) {
          // Exclude same starting point
          if (ii === i && jj === j) continue;
          
          const upRight = lines[ii][jj];
          if (!isTree(upRight)) continue;
          // console.log(`i,j: ${i},${j} - upLeft: ${upLeft}`);
          // console.log(`i,j: ${ii},${jj} - upRight: ${upRight}`);

          // Vector rotation 90° clockwise: (x, y) => (y, -x)
          const gapI = ii - i;
          const gapJ = jj - j;
          // console.log('gapI', gapI);
          // console.log('gapJ', gapJ);

          const iii = i + gapJ;
          const jjj = j - gapI;
          // console.log('iii', iii);
          // console.log('jjj', jjj);
          if (iii < 0 || row <= iii || jjj < 0 || col <= jjj) continue;
          const downLeft = lines[iii][jjj];
          // console.log(`i,j: ${iii},${jjj} - downLeft: ${downLeft}`);

          const iv = ii + gapJ;
          const jv = jj - gapI;
          // console.log('iv', iv);
          // console.log('jv', jv);
          if (iv < 0 || row <= iv || jv < 0 || col <= jv) continue;
          const downRight = lines[iv][jv];
          // console.log(`i,j: ${iv},${jv} - downRight: ${downRight}`);
          if (!isTree(downLeft) || !isTree(downRight)) continue;

          // All corners are trees
          squareCounter++;
          // console.log(`squareCounter incremented: ${squareCounter}\n`);
        }
      }
    }
  }
  console.log('squareCounter', squareCounter);
}

solutionPart2();
