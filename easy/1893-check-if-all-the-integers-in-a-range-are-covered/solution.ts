export function isCovered(ranges: number[][], left: number, right: number): boolean {
  const diff = new Array<number>(52).fill(0); // values are in 1..50
  for (const [start, end] of ranges) {
    diff[start]++;
    diff[end + 1]--;
  }
  let cover = 0;
  for (let x = 1; x <= right; x++) {
    cover += diff[x];
    if (x >= left && cover === 0) return false;
  }
  return true;
}
