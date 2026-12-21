function gcd(a: number, b: number): number {
  while (b) [a, b] = [b, a % b];
  return a;
}

// Smallest sorted list of digits 2..9 whose product is r, or null if r has a prime factor above 7.
function minDigits(r: number): number[] | null {
  const digits: number[] = [];
  for (let d = 9; d >= 2; d--) {
    while (r % d === 0) {
      digits.push(d);
      r /= d;
    }
  }
  if (r !== 1) return null;
  return digits.reverse();
}

export function smallestNumber(num: string, t: number): string {
  const full = minDigits(t);
  if (full === null) return "-1";
  const n = num.length;
  // need[i]: what the digits from position i on must still supply, given the prefix num[0..i)
  const need: number[] = new Array(n + 1).fill(t);
  let zero = n; // first position holding a 0; prefixes may not reach past it
  for (let i = 0; i < n; i++) {
    const d = num.charCodeAt(i) - 48;
    if (d === 0) {
      zero = i;
      break;
    }
    need[i + 1] = need[i] / gcd(need[i], d);
  }
  if (zero === n && need[n] === 1) return num;
  // keep the longest prefix of num we can, raise the next digit, fill the rest minimally
  for (let i = Math.min(zero, n - 1); i >= 0; i--) {
    const rest = n - i - 1;
    for (let d = num.charCodeAt(i) - 47; d <= 9; d++) {
      const digits = minDigits(need[i] / gcd(need[i], d))!;
      if (digits.length <= rest) {
        return num.slice(0, i) + d + "1".repeat(rest - digits.length) + digits.join("");
      }
    }
  }
  // no answer with n digits: use the shortest longer one
  const length = Math.max(n + 1, full.length);
  return "1".repeat(length - full.length) + full.join("");
}
