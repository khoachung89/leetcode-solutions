const gcd = (a: number, b: number): number => {
  while (b) [a, b] = [b, a % b];
  return a;
};

export function gcdSum(nums: number[]): number {
  const prefixGcd: number[] = [];
  let mx = 0;
  for (const x of nums) {
    mx = Math.max(mx, x);
    prefixGcd.push(gcd(x, mx));
  }
  prefixGcd.sort((a, b) => a - b);
  let total = 0;
  for (let i = 0, j = prefixGcd.length - 1; i < j; i++, j--) {
    total += gcd(prefixGcd[i], prefixGcd[j]); // smallest with largest
  }
  return total;
}
