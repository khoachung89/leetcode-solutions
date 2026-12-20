export function validSquare(p1: number[], p2: number[], p3: number[], p4: number[]): boolean {
  const pts = [p1, p2, p3, p4];
  // Squared lengths of all 6 segments between the 4 points (integers, no sqrt).
  const d: number[] = [];
  for (let i = 0; i < 4; i++)
    for (let j = i + 1; j < 4; j++)
      d.push((pts[i][0] - pts[j][0]) ** 2 + (pts[i][1] - pts[j][1]) ** 2);
  d.sort((x, y) => x - y);
  // 4 equal positive sides, 2 equal diagonals, diagonal^2 = 2 * side^2.
  return d[0] > 0 && d[0] === d[3] && d[4] === d[5] && d[4] === 2 * d[0];
}
