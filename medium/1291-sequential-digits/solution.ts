export function sequentialDigits(low: number, high: number): number[] {
  const digits = "123456789";
  const res: number[] = [];
  // Shorter numbers are smaller, and for one length a later start is larger,
  // so this order already produces the answers sorted.
  for (let length = String(low).length; length <= String(high).length; length++) {
    for (let start = 0; start + length <= 9; start++) {
      const num = Number(digits.slice(start, start + length));
      if (num >= low && num <= high) res.push(num);
    }
  }
  return res;
}
