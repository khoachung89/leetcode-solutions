/**
 * @param {number[]} arr
 * @return {number}
 */
var sumSubarrayMins = function (arr) {
  const MOD = 1000000007;
  const n = arr.length;
  const left = new Array(n); // choices for the start: back to the previous smaller element
  const right = new Array(n); // choices for the end: up to the next smaller-or-equal element
  let stack = [];
  for (let i = 0; i < n; i++) {
    while (stack.length && arr[stack[stack.length - 1]] > arr[i]) stack.pop();
    left[i] = i - (stack.length ? stack[stack.length - 1] : -1);
    stack.push(i);
  }
  stack = [];
  for (let i = n - 1; i >= 0; i--) {
    while (stack.length && arr[stack[stack.length - 1]] >= arr[i]) stack.pop();
    right[i] = (stack.length ? stack[stack.length - 1] : n) - i;
    stack.push(i);
  }
  let total = 0;
  for (let i = 0; i < n; i++) {
    // arr[i] * left * right <= 3 * 10^4 * (1.5 * 10^4)^2, well below 2^53
    total = (total + arr[i] * left[i] * right[i]) % MOD;
  }
  return total;
};

module.exports = { sumSubarrayMins };
