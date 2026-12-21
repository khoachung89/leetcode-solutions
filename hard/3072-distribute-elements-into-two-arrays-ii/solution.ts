class Fenwick {
  private tree: number[];
  constructor(private n: number) {
    this.tree = new Array<number>(n + 1).fill(0);
  }
  add(i: number): void {
    for (; i <= this.n; i += i & -i) this.tree[i]++;
  }
  prefix(i: number): number {
    let s = 0;
    for (; i > 0; i -= i & -i) s += this.tree[i];
    return s;
  }
}

export function resultArray(nums: number[]): number[] {
  const sorted = [...new Set(nums)].sort((a, b) => a - b);
  const rank = new Map<number, number>();
  sorted.forEach((v, i) => rank.set(v, i + 1));
  const m = sorted.length;
  const t1 = new Fenwick(m), t2 = new Fenwick(m);
  const arr1 = [nums[0]], arr2 = [nums[1]];
  t1.add(rank.get(nums[0])!);
  t2.add(rank.get(nums[1])!);
  for (let i = 2; i < nums.length; i++) {
    const x = nums[i], r = rank.get(x)!;
    const g1 = arr1.length - t1.prefix(r); // elements of arr1 greater than x
    const g2 = arr2.length - t2.prefix(r);
    if (g1 > g2 || (g1 === g2 && arr1.length <= arr2.length)) {
      arr1.push(x);
      t1.add(r);
    } else {
      arr2.push(x);
      t2.add(r);
    }
  }
  return arr1.concat(arr2);
}
