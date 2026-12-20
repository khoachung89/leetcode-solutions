export function canArrange(arr: number[], k: number): boolean {
  const count = new Array<number>(k).fill(0);
  for (const x of arr) count[((x % k) + k) % k]++;
  if (count[0] % 2 !== 0) return false;
  for (let r = 1; r <= Math.floor(k / 2); r++) {
    if (r === k - r) {
      if (count[r] % 2 !== 0) return false;
    } else if (count[r] !== count[k - r]) {
      return false;
    }
  }
  return true;
}
