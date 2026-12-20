/**
 * @param {number[][]} transactions
 * @return {number}
 */
var minimumMoney = function (transactions) {
  let loss = 0; // total money lost by all losing transactions
  let extra = 0; // the largest money that must be in hand for the transaction placed last
  for (const [cost, back] of transactions) {
    if (cost > back) {
      loss += cost - back;
      extra = Math.max(extra, back);
    } else {
      extra = Math.max(extra, cost);
    }
  }
  return loss + extra;
};

module.exports = { minimumMoney };
