export function totalWaviness(num1: number, num2: number): number {
  let total = 0;
  for (let x = num1; x <= num2; x++) {
    const d = String(x);
    // only inner digits can be peaks or valleys
    for (let i = 1; i < d.length - 1; i++) {
      if ((d[i] > d[i - 1] && d[i] > d[i + 1]) || (d[i] < d[i - 1] && d[i] < d[i + 1])) total++;
    }
  }
  return total;
}
