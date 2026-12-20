/**
 * @param {number[]} customers
 * @param {number[]} grumpy
 * @param {number} minutes
 * @return {number}
 */
var maxSatisfied = function (customers, grumpy, minutes) {
  // base: customers already happy (owner not grumpy).
  // Slide a window of length `minutes` and track the extra customers it
  // would win back (grumpy minutes inside the window).
  let base = 0;
  let extra = 0;
  let bestExtra = 0;
  for (let i = 0; i < customers.length; i++) {
    if (grumpy[i]) extra += customers[i];
    else base += customers[i];
    if (i >= minutes && grumpy[i - minutes]) extra -= customers[i - minutes]; // leaves the window
    bestExtra = Math.max(bestExtra, extra);
  }
  return base + bestExtra;
};

module.exports = { maxSatisfied };
