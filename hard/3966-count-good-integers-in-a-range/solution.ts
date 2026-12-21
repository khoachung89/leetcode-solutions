export function goodIntegers(l: number, r: number, k: number): number {
  // Good integers in [1, x].
  const countUpto = (x: number): number => {
    if (x <= 0) return 0;
    const digits = String(x).split("").map(Number);
    const L = digits.length;
    // ways[len][d]: good digit strings of length len starting with digit d
    const ways: number[][] = Array.from({ length: L + 1 }, () => new Array(10).fill(0));
    for (let d = 0; d < 10; d++) ways[1][d] = 1;
    for (let len = 2; len <= L; len++)
      for (let d = 0; d < 10; d++)
        for (let e = 0; e < 10; e++)
          if (Math.abs(d - e) <= k) ways[len][d] += ways[len - 1][e];
    let total = 0;
    for (let len = 1; len < L; len++) for (let d = 1; d < 10; d++) total += ways[len][d];
    let prev = -1;
    for (let i = 0; i < L; i++) {
      for (let d = i === 0 ? 1 : 0; d < digits[i]; d++)
        if (prev === -1 || Math.abs(d - prev) <= k) total += ways[L - i][d];
      if (prev !== -1 && Math.abs(digits[i] - prev) > k) return total;
      prev = digits[i];
    }
    return total + 1; // x itself is good
  };
  return countUpto(r) - countUpto(l - 1);
}
