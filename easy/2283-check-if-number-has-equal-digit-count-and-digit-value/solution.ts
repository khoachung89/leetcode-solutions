export function digitCount(num: string): boolean {
  const freq = new Array<number>(10).fill(0);
  for (const c of num) freq[c.charCodeAt(0) - 48]++;
  // digit i of num must say how many times i appears
  for (let i = 0; i < num.length; i++) {
    if (freq[i] !== num.charCodeAt(i) - 48) return false;
  }
  return true;
}
