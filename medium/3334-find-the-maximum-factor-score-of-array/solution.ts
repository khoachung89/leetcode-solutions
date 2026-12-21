function gcd(a: number, b: number): number {
  while (b) [a, b] = [b, a % b];
  return a;
}
// lcm(1..30) is about 2.3e12, so every value here stays an exact integer below 2^53.
const lcm = (a: number, b: number): number => (a / gcd(a, b)) * b;

export function maxScore(nums: number[]): number {
  const n = nums.length;
  // Prefix and suffix gcd / lcm let us drop any one element in O(1).
  const pg = new Array<number>(n + 1).fill(0), pl = new Array<number>(n + 1).fill(1);
  const sg = new Array<number>(n + 1).fill(0), sl = new Array<number>(n + 1).fill(1);
  for (let i = 0; i < n; i++) {
    pg[i + 1] = gcd(pg[i], nums[i]);
    pl[i + 1] = lcm(pl[i], nums[i]);
  }
  for (let i = n - 1; i >= 0; i--) {
    sg[i] = gcd(sg[i + 1], nums[i]);
    sl[i] = lcm(sl[i + 1], nums[i]);
  }
  let best = pg[n] * pl[n]; // remove nothing
  for (let i = 0; i < n; i++) {
    // Remove nums[i]; an empty array has gcd 0, so score 0.
    best = Math.max(best, gcd(pg[i], sg[i + 1]) * lcm(pl[i], sl[i + 1]));
  }
  return best;
}
