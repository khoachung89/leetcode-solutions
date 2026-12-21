/**
 * @param {number} purchaseAmount
 * @return {number}
 */
var accountBalanceAfterPurchase = function (purchaseAmount) {
  // Adding 5 then dropping the last digit rounds to the nearest 10, ties going up.
  return 100 - Math.floor((purchaseAmount + 5) / 10) * 10;
};

module.exports = { accountBalanceAfterPurchase };
