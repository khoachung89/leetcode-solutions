/**
 * @param {string} s
 * @param {number} k
 * @param {character} letter
 * @param {number} repetition
 * @return {string}
 */
var smallestSubsequence = function (s, k, letter, repetition) {
  const n = s.length;
  let remaining = 0; // copies of `letter` not yet scanned
  for (const c of s) if (c === letter) remaining++;
  const stack = [];
  let inStack = 0; // copies of `letter` currently on the stack
  for (let i = 0; i < n; i++) {
    const c = s[i];
    // Pop a larger top while we can still fill k characters and keep enough letters.
    while (
      stack.length > 0 &&
      stack[stack.length - 1] > c &&
      stack.length - 1 + (n - i) >= k &&
      (stack[stack.length - 1] !== letter || inStack - 1 + remaining >= repetition)
    ) {
      if (stack.pop() === letter) inStack--;
    }
    if (stack.length < k) {
      if (c === letter) {
        stack.push(c);
        inStack++;
      } else if (k - stack.length > repetition - inStack) {
        // Only take a non-letter if room is left for the letters still needed.
        stack.push(c);
      }
    }
    if (c === letter) remaining--;
  }
  return stack.join("");
};

module.exports = { smallestSubsequence };
