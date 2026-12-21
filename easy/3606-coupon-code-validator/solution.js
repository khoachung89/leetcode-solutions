/**
 * @param {string[]} code
 * @param {string[]} businessLine
 * @param {boolean[]} isActive
 * @return {string[]}
 */
var validateCoupons = function (code, businessLine, isActive) {
  const order = { electronics: 0, grocery: 1, pharmacy: 2, restaurant: 3 };
  const goodCode = /^[A-Za-z0-9_]+$/;
  const valid = [];
  for (let i = 0; i < code.length; i++) {
    if (isActive[i] && Object.prototype.hasOwnProperty.call(order, businessLine[i]) && goodCode.test(code[i])) {
      valid.push([order[businessLine[i]], code[i]]);
    }
  }
  valid.sort((a, b) => a[0] - b[0] || (a[1] < b[1] ? -1 : a[1] > b[1] ? 1 : 0));
  return valid.map((v) => v[1]);
};

module.exports = { validateCoupons };
