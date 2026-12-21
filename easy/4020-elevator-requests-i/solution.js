/**
 * @param {number} n
 * @param {number[]} requests
 * @return {number}
 */
var elevatorRequests = function (n, requests) {
  let total = 0, floor = 0;
  for (const r of requests) {
    total += Math.abs(r - floor);
    floor = r;
  }
  return total;
};

module.exports = { elevatorRequests };
