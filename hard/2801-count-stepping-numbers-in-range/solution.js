const MOD = 1000000007;

function countUpTo(s) {
  // state index = prev * 4 + tight * 2 + started; prev 10 means "no digit yet"
  let cur = new Array(44).fill(0);
  cur[10 * 4 + 2] = 1;
  for (const ch of s) {
    const limitDigit = ch.charCodeAt(0) - 48;
    const nxt = new Array(44).fill(0);
    for (let state = 0; state < 44; state++) {
      const c = cur[state];
      if (c === 0) continue;
      const prev = Math.floor(state / 4), tight = Math.floor(state / 2) % 2, started = state % 2;
      const top = tight ? limitDigit : 9;
      for (let d = 0; d <= top; d++) {
        const nt = tight && d === top ? 1 : 0;
        let ns;
        if (!started && d === 0) ns = 10 * 4 + nt * 2;
        else if (started && Math.abs(d - prev) !== 1) continue;
        else ns = d * 4 + nt * 2 + 1;
        nxt[ns] = (nxt[ns] + c) % MOD;
      }
    }
    cur = nxt;
  }
  let total = 0;
  for (let st = 1; st < 44; st += 2) total = (total + cur[st]) % MOD;
  return total;
}

function isStepping(s) {
  for (let i = 1; i < s.length; i++) {
    if (Math.abs(s.charCodeAt(i) - s.charCodeAt(i - 1)) !== 1) return 0;
  }
  return 1;
}

/**
 * @param {string} low
 * @param {string} high
 * @return {number}
 */
var countSteppingNumbers = function (low, high) {
  return (((countUpTo(high) - countUpTo(low) + isStepping(low)) % MOD) + MOD) % MOD;
};

module.exports = { countSteppingNumbers };
