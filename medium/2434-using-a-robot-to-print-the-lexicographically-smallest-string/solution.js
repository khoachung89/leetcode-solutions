/**
 * @param {string} s
 * @return {string}
 */
var robotWithString = function (s) {
  const n = s.length;
  // suffixMin[i] = smallest character code in s[i:]; 123 ('{', after 'z') for the empty suffix.
  const suffixMin = new Uint8Array(n + 1);
  suffixMin[n] = 123;
  for (let i = n - 1; i >= 0; i--) suffixMin[i] = Math.min(s.charCodeAt(i), suffixMin[i + 1]);
  const stack = [];
  const out = [];
  for (let i = 0; i < n; i++) {
    stack.push(s.charCodeAt(i));
    // Write the top while nothing still unread is smaller than it.
    while (stack.length && stack[stack.length - 1] <= suffixMin[i + 1]) {
      out.push(String.fromCharCode(stack.pop()));
    }
  }
  return out.join("");
};

module.exports = { robotWithString };
