/**
 * @param {number[]} nums
 * @return {number[]}
 */
var replaceNonCoprimes = function (nums) {
  const gcd = (a, b) => {
    while (b) [a, b] = [b, a % b];
    return a;
  };
  const stack = [];
  for (let x of nums) {
    // Merge x with the top while they share a factor; the merged value
    // may now clash with the element below, so keep checking.
    while (stack.length) {
      const g = gcd(stack[stack.length - 1], x);
      if (g === 1) break;
      x = (stack.pop() / g) * x; // lcm
    }
    stack.push(x);
  }
  return stack;
};

module.exports = { replaceNonCoprimes };
