export function recoverArray(nums: number[]): number[] {
  const a = [...nums].sort((x, y) => x - y);
  const n = a.length;
  const tried = new Set<number>();
  // the smallest value is always some arr[i] - k, so its partner a[0] + 2k is one of the others
  for (let i = 1; i < n; i++) {
    const d = a[i] - a[0]; // candidate 2k
    if (d === 0 || d % 2 !== 0 || tried.has(d)) continue;
    tried.add(d);
    const used: boolean[] = new Array(n).fill(false);
    const arr: number[] = [];
    let j = 0;
    let ok = true;
    for (let lo = 0; lo < n; lo++) {
      if (used[lo]) continue;
      // the smallest unused value must be a low; find its high lo + d (j only moves forward)
      j = Math.max(j, lo + 1);
      while (j < n && (used[j] || a[j] - a[lo] < d)) j++;
      if (j === n || a[j] - a[lo] !== d) {
        ok = false;
        break;
      }
      used[j] = true;
      arr.push(a[lo] + d / 2);
      j++;
    }
    if (ok) return arr;
  }
  return [];
}
