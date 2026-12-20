/**
 * @param {number[]} prices
 * @return {number[]}
 */
var finalPrices = function (prices) {
  const ans = prices.slice();
  const stack = []; // indexes still waiting for a discount; their prices strictly increase upward
  for (let j = 0; j < prices.length; j++) {
    const p = prices[j];
    while (stack.length && prices[stack[stack.length - 1]] >= p) {
      ans[stack.pop()] -= p; // p is the first later price not above it
    }
    stack.push(j);
  }
  return ans;
};

module.exports = { finalPrices };
