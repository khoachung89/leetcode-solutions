export function maxPathLength(coordinates: number[][], k: number): number {
  const [xk, yk] = coordinates[k];

  const lis = (points: number[][]): number => {
    // x ascending, y descending on equal x, so equal x never chain
    points.sort((a, b) => (a[0] !== b[0] ? a[0] - b[0] : b[1] - a[1]));
    const tails: number[] = []; // tails[len-1] = smallest last y of a chain of that length
    for (const [, y] of points) {
      let lo = 0, hi = tails.length;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (tails[mid] < y) lo = mid + 1;
        else hi = mid;
      }
      tails[lo] = y;
    }
    return tails.length;
  };

  const below = coordinates.filter(([x, y]) => x < xk && y < yk);
  const above = coordinates.filter(([x, y]) => x > xk && y > yk);
  return lis(below) + 1 + lis(above);
}
