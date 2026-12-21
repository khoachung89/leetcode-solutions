class MinHeap {
  private a: number[] = [];
  top(): number {
    return this.a[0];
  }
  push(x: number): void {
    const a = this.a;
    a.push(x);
    let i = a.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (a[p] <= a[i]) break;
      [a[p], a[i]] = [a[i], a[p]];
      i = p;
    }
  }
  pop(): void {
    const a = this.a;
    const last = a.pop()!;
    if (a.length) {
      a[0] = last;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1, r = l + 1;
        let s = i;
        if (l < a.length && a[l] < a[s]) s = l;
        if (r < a.length && a[r] < a[s]) s = r;
        if (s === i) break;
        [a[s], a[i]] = [a[i], a[s]];
        i = s;
      }
    }
  }
}

export function maximumCount(nums: number[], queries: number[][]): number[] {
  const n = nums.length;
  let limit = 2;
  for (const x of nums) limit = Math.max(limit, x + 1);
  for (const [, v] of queries) limit = Math.max(limit, v + 1);
  const isPrime = new Uint8Array(limit).fill(1);
  isPrime[0] = 0;
  isPrime[1] = 0;
  for (let i = 2; i * i < limit; i++) {
    if (isPrime[i]) for (let j = i * i; j < limit; j += i) isPrime[j] = 0;
  }

  // Segment tree over split points k = 1..n-1 (stored at index k - 1):
  // value = number of primes that occur both in nums[0..k-1] and in nums[k..].
  const size = n - 1;
  const mx = new Int32Array(4 * size);
  const lz = new Int32Array(4 * size);
  const add = (node: number, lo: number, hi: number, l: number, r: number, v: number): void => {
    if (r < lo || hi < l) return;
    if (l <= lo && hi <= r) {
      mx[node] += v;
      lz[node] += v;
      return;
    }
    const mid = (lo + hi) >> 1;
    add(2 * node, lo, mid, l, r, v);
    add(2 * node + 1, mid + 1, hi, l, r, v);
    mx[node] = Math.max(mx[2 * node], mx[2 * node + 1]) + lz[node];
  };

  const minHeap = new Map<number, MinHeap>();
  const maxHeap = new Map<number, MinHeap>();
  const cnt = new Map<number, number>();
  const first = (p: number): number => {
    const h = minHeap.get(p)!;
    while (nums[h.top()] !== p) h.pop();
    return h.top();
  };
  const last = (p: number): number => {
    const h = maxHeap.get(p)!; // stores -index
    while (nums[-h.top()] !== p) h.pop();
    return -h.top();
  };
  const contribute = (p: number, v: number): void => {
    // prime p is on both sides for splits k with first < k <= last
    const f = first(p), l = last(p);
    if (f < l) add(1, 0, size - 1, f, l - 1, v);
  };
  const insert = (i: number, p: number): void => {
    if (!cnt.has(p)) {
      minHeap.set(p, new MinHeap());
      maxHeap.set(p, new MinHeap());
      cnt.set(p, 0);
    }
    minHeap.get(p)!.push(i);
    maxHeap.get(p)!.push(-i);
    cnt.set(p, cnt.get(p)! + 1);
  };

  let distinct = 0;
  for (let i = 0; i < n; i++) {
    const x = nums[i];
    if (isPrime[x]) {
      if ((cnt.get(x) || 0) === 0) distinct++;
      insert(i, x);
    }
  }
  for (const p of cnt.keys()) contribute(p, 1);

  const ans: number[] = [];
  for (const [i, val] of queries) {
    const old = nums[i];
    if (old !== val) {
      if (isPrime[old]) {
        contribute(old, -1);
        nums[i] = -1; // position i no longer holds old
        cnt.set(old, cnt.get(old)! - 1);
        if (cnt.get(old)! > 0) contribute(old, 1);
        else distinct--;
      }
      if (isPrime[val]) {
        if ((cnt.get(val) || 0) > 0) contribute(val, -1);
        else distinct++;
        nums[i] = val;
        insert(i, val);
        contribute(val, 1);
      }
      nums[i] = val;
    }
    ans.push(distinct + mx[1]);
  }
  return ans;
}
