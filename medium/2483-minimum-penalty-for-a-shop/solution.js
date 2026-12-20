/**
 * @param {string} customers
 * @return {number}
 */
var bestClosingTime = function (customers) {
  // Moving the closing hour past hour i changes the penalty by -1 for 'Y'
  // (a customer is now served) and +1 for 'N' (an idle open hour).
  // Track gain = penalty(0) - penalty(j); the best j maximises it.
  let gain = 0;
  let best = 0;
  let bestHour = 0;
  for (let i = 0; i < customers.length; i++) {
    gain += customers[i] === "Y" ? 1 : -1;
    if (gain > best) {
      // strict: keep the earliest hour on ties
      best = gain;
      bestHour = i + 1;
    }
  }
  return bestHour;
};

module.exports = { bestClosingTime };
