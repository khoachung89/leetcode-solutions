/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
var smallestPalindrome = function (s, k) {
  const n = s.length;
  const cnt = new Array(26).fill(0);
  for (let i = 0; i < n >> 1; i++) cnt[s.charCodeAt(i) - 97]++; // half of every letter
  const mid = n % 2 ? s[n >> 1] : "";

  // C(a, b), capped: anything >= k is returned as k
  const binom = (a, b) => {
    b = Math.min(b, a - b);
    let r = 1;
    for (let i = 0; i < b; i++) {
      r = (r * (a - i)) / (i + 1); // exact: r * (a - i) <= k * a stays below 2^53
      if (r >= k) return k; // C(a, i) only grows while i <= a / 2
    }
    return r;
  };
  // multinomial total! / prod(cnt!), capped at k
  const arrangements = (total) => {
    let r = 1;
    for (const c of cnt) {
      if (c) {
        r *= binom(total, c);
        if (r >= k) return k;
        total -= c;
      }
    }
    return r;
  };

  let remaining = n >> 1;
  if (arrangements(remaining) < k) return "";
  const half = [];
  while (remaining) {
    for (let c = 0; c < 26; c++) {
      if (cnt[c] === 0) continue;
      cnt[c]--;
      const ways = arrangements(remaining - 1);
      if (ways >= k) {
        half.push(String.fromCharCode(97 + c));
        break;
      }
      k -= ways; // skip every half that starts with this letter
      cnt[c]++;
    }
    remaining--;
  }
  const h = half.join("");
  return h + mid + [...h].reverse().join("");
};

module.exports = { smallestPalindrome };
