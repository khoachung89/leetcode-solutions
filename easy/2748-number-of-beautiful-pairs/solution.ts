export function countBeautifulPairs(nums: number[]): number {
  const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
  const first: number[] = new Array(10).fill(0); // how many earlier numbers start with each digit
  let ans = 0;
  for (let x of nums) {
    const last = x % 10;
    for (let d = 1; d <= 9; d++) {
      if (first[d] > 0 && gcd(d, last) === 1) ans += first[d];
    }
    while (x >= 10) x = Math.floor(x / 10);
    first[x]++;
  }
  return ans;
}
