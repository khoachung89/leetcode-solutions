/**
 * @param {number[]} tickets
 * @param {number} k
 * @return {number}
 */
var timeRequiredToBuy = function (tickets, k) {
  const need = tickets[k];
  let total = 0;
  for (let i = 0; i < tickets.length; i++) {
    // people up to k buy at most `need` tickets before k finishes; people behind k get one round fewer
    total += Math.min(tickets[i], i <= k ? need : need - 1);
  }
  return total;
};

module.exports = { timeRequiredToBuy };
