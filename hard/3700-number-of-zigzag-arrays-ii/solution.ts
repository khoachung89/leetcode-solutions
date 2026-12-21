const MOD = 1000000007;

// (a * b) % MOD without leaving the safe integer range: a, b < 2^30.
function mulMod(a: number, b: number): number {
  const hi = Math.floor(a / 65536);
  const lo = a % 65536;
  return (((hi * b) % MOD) * 65536 + lo * b) % MOD;
}

function mulMat(a: number[][], b: number[][]): number[][] {
  const m = a.length;
  const c = Array.from({ length: m }, () => new Array<number>(m).fill(0));
  for (let i = 0; i < m; i++) {
    const ci = c[i];
    for (let k = 0; k < m; k++) {
      const aik = a[i][k];
      if (aik === 0) continue;
      const bk = b[k];
      for (let j = 0; j < m; j++) {
        if (bk[j] !== 0) ci[j] = (ci[j] + mulMod(aik, bk[j])) % MOD;
      }
    }
  }
  return c;
}

function mulVec(a: number[][], vec: number[]): number[] {
  const m = a.length;
  const out = new Array<number>(m).fill(0);
  for (let i = 0; i < m; i++) {
    let s = 0;
    for (let j = 0; j < m; j++) s = (s + mulMod(a[i][j], vec[j])) % MOD;
    out[i] = s;
  }
  return out;
}

export function zigZagArrays(n: number, l: number, r: number): number {
  const m = r - l + 1;
  // One step of the up-only recurrence (see part I): M[v][w] = 1 when v + w >= m.
  let mat: number[][] = Array.from({ length: m }, (_, v) =>
    Array.from({ length: m }, (_, w) => (v + w >= m ? 1 : 0))
  );
  let vec = Array.from({ length: m }, (_, v) => v); // length 2
  let e = n - 2;
  while (e > 0) {
    if (e % 2 === 1) vec = mulVec(mat, vec);
    e = Math.floor(e / 2);
    if (e > 0) mat = mulMat(mat, mat);
  }
  let total = 0;
  for (const x of vec) total = (total + x) % MOD;
  return (2 * total) % MOD;
}
