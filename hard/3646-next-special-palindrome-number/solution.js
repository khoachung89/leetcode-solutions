const MAX_LEN = 16; // every n <= 10^15 has a special number above it with at most 16 digits

function build() {
  const found = new Set();
  for (let mask = 1; mask < 1 << 9; mask++) {
    const digits = [];
    for (let d = 1; d <= 9; d++) if ((mask >> (d - 1)) & 1) digits.push(d);
    if (digits.reduce((s, d) => s + d, 0) > MAX_LEN) continue;
    const odd = digits.filter((d) => d % 2 === 1);
    if (odd.length > 1) continue;
    const middle = odd.length ? String(odd[0]) : "";
    const halfCount = new Map();
    let halfLen = 0;
    for (const d of digits) {
      if (d >> 1) {
        halfCount.set(d, d >> 1);
        halfLen += d >> 1;
      }
    }
    const buf = [];
    const gen = () => {
      if (buf.length === halfLen) {
        const h = buf.join("");
        found.add(Number(h + middle + [...h].reverse().join("")));
        return;
      }
      for (const [d, c] of halfCount) {
        if (c > 0) {
          halfCount.set(d, c - 1);
          buf.push(d);
          gen();
          buf.pop();
          halfCount.set(d, c);
        }
      }
    };
    gen();
  }
  return [...found].sort((a, b) => a - b);
}

const SPECIAL = build();

/**
 * @param {number} n
 * @return {number}
 */
var specialPalindrome = function (n) {
  // first special number greater than n
  let lo = 0, hi = SPECIAL.length - 1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (SPECIAL[mid] > n) hi = mid;
    else lo = mid + 1;
  }
  return SPECIAL[lo];
};

module.exports = { specialPalindrome };
