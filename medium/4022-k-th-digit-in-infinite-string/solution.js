/**
 * @param {number} k
 * @return {number}
 */
var kthDigit = function (k) {
  // Each block 10b..10b+9 holds numbers of one length, so the d-digit numbers form one
  // stretch; only their order inside each block changes. All values stay below 2^53.
  let d = 1, count = 9, first = 1;
  while (k > d * count) {
    k -= d * count;
    d++;
    count *= 10;
    first *= 10;
  }
  const pos = k - 1;
  let num = first + Math.floor(pos / d); // the number here if every block ran upwards
  const block = Math.floor(num / 10);
  if (block % 2 === 1) num = 10 * block + 9 - (num % 10); // odd blocks run downwards
  return Number(String(num)[pos % d]);
};

module.exports = { kthDigit };
