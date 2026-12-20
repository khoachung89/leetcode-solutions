export function maxValue(n: string, x: number): string {
  const d = String(x);
  let i: number;
  if (n[0] === "-") {
    // Negative: make the magnitude as small as possible.
    i = 1;
    while (i < n.length && n[i] <= d) i++;
  } else {
    // Positive: make the number as large as possible.
    i = 0;
    while (i < n.length && n[i] >= d) i++;
  }
  return n.slice(0, i) + d + n.slice(i);
}
