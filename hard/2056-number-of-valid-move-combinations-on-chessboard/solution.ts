const ORTHOGONAL = [[1, 0], [-1, 0], [0, 1], [0, -1]];
const DIAGONAL = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
const DIRECTIONS: Record<string, number[][]> = {
  rook: ORTHOGONAL,
  bishop: DIAGONAL,
  queen: [...ORTHOGONAL, ...DIAGONAL],
};
const STEPS = 7;

export function countCombinations(pieces: string[], positions: number[][]): number {
  const movesOf = (piece: string, r: number, c: number): number[][] => {
    const moves: number[][] = [new Array(STEPS).fill(r * 8 + c)];
    for (const [dr, dc] of DIRECTIONS[piece]) {
      for (let dist = 1; r + dr * dist >= 0 && r + dr * dist < 8 && c + dc * dist >= 0 && c + dc * dist < 8; dist++) {
        const path: number[] = [];
        for (let t = 1; t <= STEPS; t++) {
          const step = Math.min(t, dist);
          path.push((r + dr * step) * 8 + (c + dc * step));
        }
        moves.push(path);
      }
    }
    return moves;
  };

  const options = pieces.map((p, i) => movesOf(p, positions[i][0] - 1, positions[i][1] - 1));
  const chosen: number[][] = [];
  const clash = (a: number[], b: number[]): boolean => {
    for (let t = 0; t < STEPS; t++) if (a[t] === b[t]) return true;
    return false;
  };
  const count = (i: number): number => {
    if (i === options.length) return 1;
    let total = 0;
    for (const move of options[i]) {
      if (chosen.every((other) => !clash(move, other))) {
        chosen.push(move);
        total += count(i + 1);
        chosen.pop();
      }
    }
    return total;
  };
  return count(0);
}
