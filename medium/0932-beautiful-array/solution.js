/**
 * @param {number} n
 * @return {number[]}
 */
var beautifulArray = function (n) {
  // If a is beautiful, so are 2a - 1 (all odd) and 2a (all even): an affine map keeps
  // "no middle average". Odd half followed by even half stays beautiful, because an
  // odd + even sum is odd and cannot be twice any integer.
  let res = [1];
  while (res.length < n) {
    const next = [];
    for (const x of res) if (2 * x - 1 <= n) next.push(2 * x - 1);
    for (const x of res) if (2 * x <= n) next.push(2 * x);
    res = next;
  }
  return res;
};

module.exports = { beautifulArray };
