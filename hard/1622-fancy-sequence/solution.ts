const MOD = 1000000007;

// (x * y) % MOD without leaving the exact range of doubles: split y into 16-bit halves
function mulMod(x: number, y: number): number {
  const hi = Math.floor(y / 65536);
  const lo = y % 65536;
  return (((x * hi) % MOD) * 65536 + x * lo) % MOD;
}

function powMod(b: number, e: number): number {
  let r = 1;
  while (e > 0) {
    if (e % 2 === 1) r = mulMod(r, b);
    b = mulMod(b, b);
    e = Math.floor(e / 2);
  }
  return r;
}

// modular inverses of every possible multiplier (1..100)
const INV: number[] = [0];
for (let m = 1; m <= 100; m++) INV.push(powMod(m, MOD - 2));

/** Every real value is a * stored + b (mod MOD) for one global pair (a, b). */
export class Fancy {
  private stored: number[] = [];
  private a = 1;
  private b = 0;
  private invA = 1; // inverse of a, kept up to date so append stays O(1)

  append(val: number): void {
    // store x with a * x + b == val, i.e. x = (val - b) / a
    this.stored.push(mulMod((val - this.b + MOD) % MOD, this.invA));
  }

  addAll(inc: number): void {
    this.b = (this.b + inc) % MOD;
  }

  multAll(m: number): void {
    this.a = mulMod(this.a, m);
    this.b = mulMod(this.b, m);
    this.invA = mulMod(this.invA, INV[m]);
  }

  getIndex(idx: number): number {
    if (idx >= this.stored.length) return -1;
    return (mulMod(this.a, this.stored[idx]) + this.b) % MOD;
  }
}
