const MOD = 1000000007;

// (a * b) % MOD without leaving the exact range of a double
function mulMod(a: number, b: number): number {
  return (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
}

function matMul(a: number[][], b: number[][]): number[][] {
  const res: number[][] = [];
  for (let i = 0; i < 26; i++) {
    const row: number[] = new Array(26).fill(0);
    for (let k = 0; k < 26; k++) {
      const x = a[i][k];
      if (x === 0) continue;
      const bk = b[k];
      for (let j = 0; j < 26; j++) row[j] = (row[j] + mulMod(x, bk[j])) % MOD;
    }
    res.push(row);
  }
  return res;
}

export function lengthAfterTransformations(s: string, t: number, nums: number[]): number {
  // m[c][d] = 1 when one transformation of letter c produces letter d
  let m: number[][] = [];
  for (let c = 0; c < 26; c++) {
    const row: number[] = new Array(26).fill(0);
    for (let step = 1; step <= nums[c]; step++) row[(c + step) % 26]++;
    m.push(row);
  }
  let vec: number[] = new Array(26).fill(0);
  for (let i = 0; i < s.length; i++) vec[s.charCodeAt(i) - 97]++;
  // row vector times m^t, by binary exponentiation
  while (t > 0) {
    if (t & 1) {
      const nv: number[] = new Array(26).fill(0);
      for (let k = 0; k < 26; k++) {
        if (vec[k] === 0) continue;
        for (let j = 0; j < 26; j++) nv[j] = (nv[j] + mulMod(vec[k], m[k][j])) % MOD;
      }
      vec = nv;
    }
    t = Math.floor(t / 2);
    if (t > 0) m = matMul(m, m);
  }
  let total = 0;
  for (const v of vec) total = (total + v) % MOD;
  return total;
}
