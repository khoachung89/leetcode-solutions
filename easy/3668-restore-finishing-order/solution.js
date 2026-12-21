/**
 * @param {number[]} order
 * @param {number[]} friends
 * @return {number[]}
 */
var recoverOrder = function (order, friends) {
  const isFriend = new Set(friends);
  return order.filter((x) => isFriend.has(x));
};

module.exports = { recoverOrder };
