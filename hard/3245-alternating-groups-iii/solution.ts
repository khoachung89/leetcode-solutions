class Fenwick {
  private tree: number[];
  private log = 1;
  constructor(private n: number) {
    this.tree = new Array(n + 1).fill(0);
    while (1 << this.log <= n) this.log++;
  }
  add(i: number, delta: number): void { // 1-based
    for (; i <= this.n; i += i & -i) this.tree[i] += delta;
  }
  prefix(i: number): number { // sum of positions 1..i
    let total = 0;
    for (; i > 0; i -= i & -i) total += this.tree[i];
    return total;
  }
  kth(k: number): number { // smallest position whose prefix sum reaches k
    let pos = 0;
    for (let b = this.log; b >= 0; b--) {
      const nxt = pos + (1 << b);
      if (nxt <= this.n && this.tree[nxt] < k) {
        pos = nxt;
        k -= this.tree[nxt];
      }
    }
    return pos + 1;
  }
}

export function numberOfAlternatingGroups(colors: number[], queries: number[][]): number[] {
  const n = colors.length;
  const breaks = new Fenwick(n);   // position b+1 holds 1 when colors[b] == colors[b+1]
  const runCount = new Fenwick(n); // by run length: how many runs
  const runSum = new Fenwick(n);   // by run length: total length
  const isBreak: boolean[] = new Array(n).fill(false);

  const gap = (a: number, b: number): number => { const d = (((b - a) % n) + n) % n; return d === 0 ? n : d; };
  const changeRun = (len: number, sign: number): void => { runCount.add(len, sign); runSum.add(len, sign * len); };
  const neighbours = (p: number): [number, number] => {
    const total = breaks.prefix(n);
    const k = breaks.prefix(p);
    const prev = (k > 0 ? breaks.kth(k) : breaks.kth(total)) - 1;
    const k2 = breaks.prefix(p + 1);
    const next = (k2 < total ? breaks.kth(k2 + 1) : breaks.kth(1)) - 1;
    return [prev, next];
  };
  const addBreak = (p: number): void => {
    if (breaks.prefix(n) === 0) changeRun(n, 1);
    else {
      const [q, r] = neighbours(p);
      changeRun(gap(q, r), -1);
      changeRun(gap(q, p), 1);
      changeRun(gap(p, r), 1);
    }
    breaks.add(p + 1, 1);
    isBreak[p] = true;
  };
  const removeBreak = (p: number): void => {
    breaks.add(p + 1, -1);
    isBreak[p] = false;
    if (breaks.prefix(n) === 0) changeRun(n, -1);
    else {
      const [q, r] = neighbours(p);
      changeRun(gap(q, p), -1);
      changeRun(gap(p, r), -1);
      changeRun(gap(q, r), 1);
    }
  };

  for (let i = 0; i < n; i++) if (colors[i] === colors[(i + 1) % n]) addBreak(i);

  const answer: number[] = [];
  for (const q of queries) {
    if (q[0] === 1) {
      const size = q[1];
      if (breaks.prefix(n) === 0) {
        answer.push(n);
        continue;
      }
      const cnt = runCount.prefix(n) - runCount.prefix(size - 1);
      const total = runSum.prefix(n) - runSum.prefix(size - 1);
      answer.push(total - (size - 1) * cnt);
    } else {
      const idx = q[1], color = q[2];
      if (colors[idx] === color) continue;
      const spots = [(idx - 1 + n) % n, idx];
      for (const p of spots) if (isBreak[p]) removeBreak(p);
      colors[idx] = color;
      for (const p of spots) if (colors[p] === colors[(p + 1) % n]) addBreak(p);
    }
  }
  return answer;
}
