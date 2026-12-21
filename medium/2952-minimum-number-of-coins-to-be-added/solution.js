/**
 * @param {number[]} coins
 * @param {number} target
 * @return {number}
 */
var minimumAddedCoins = function (coins, target) {
  coins.sort((a, b) => a - b);
  let reach = 0; // every sum in 1..reach can be formed
  let added = 0;
  let i = 0;
  while (reach < target) {
    if (i < coins.length && coins[i] <= reach + 1) {
      reach += coins[i++];
    } else {
      reach += reach + 1; // add a coin worth reach + 1
      added++;
    }
  }
  return added;
};

module.exports = { minimumAddedCoins };
