export function countConsistent(nums: number[]): number {
  const last = new Map<number, number>();
  let vals: number[] = [], starts: number[] = [];
  let total = 0;
  for (let r = 0; r < nums.length; r++) {
    const x = nums[r];
    last.set(x, r);
    const nv: number[] = [x], ns: number[] = [r];
    for (let g = 0; g < vals.length; g++) {
      const v = vals[g] & x;
      if (v === nv[nv.length - 1]) ns[ns.length - 1] = starts[g];
      else { nv.push(v); ns.push(starts[g]); }
    }
    vals = nv; starts = ns;
    let hi = r;
    for (let g = 0; g < vals.length; g++) {
      const lo = starts[g];
      const p = last.has(vals[g]) ? (last.get(vals[g]) as number) : -1;
      const top = Math.min(hi, p);
      if (top >= lo) total += top - lo + 1;
      hi = lo - 1;
    }
  }
  return total;
}
