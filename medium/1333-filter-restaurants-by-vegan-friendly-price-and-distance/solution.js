/**
 * @param {number[][]} restaurants
 * @param {number} veganFriendly
 * @param {number} maxPrice
 * @param {number} maxDistance
 * @return {number[]}
 */
var filterRestaurants = function (restaurants, veganFriendly, maxPrice, maxDistance) {
  return restaurants
    .filter((r) => (veganFriendly === 0 || r[2] === 1) && r[3] <= maxPrice && r[4] <= maxDistance)
    .sort((x, y) => y[1] - x[1] || y[0] - x[0])
    .map((r) => r[0]);
};

module.exports = { filterRestaurants };
