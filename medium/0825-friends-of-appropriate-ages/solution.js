/**
 * @param {number[]} ages
 * @return {number}
 */
var numFriendRequests = function (ages) {
  const count = new Array(121).fill(0);
  for (const age of ages) count[age]++;
  const prefix = new Array(121).fill(0); // prefix[a] = number of people aged <= a
  for (let a = 1; a <= 120; a++) prefix[a] = prefix[a - 1] + count[a];

  let total = 0;
  for (let a = 15; a <= 120; a++) {
    // below 15 nobody qualifies (floor(a / 2) + 7 >= a)
    if (count[a] === 0) continue;
    // x may ask y when floor(a / 2) + 7 < age(y) <= a
    const inRange = prefix[a] - prefix[Math.floor(a / 2) + 7];
    total += count[a] * (inRange - 1); // minus 1: nobody asks themselves
  }
  return total;
};

module.exports = { numFriendRequests };
