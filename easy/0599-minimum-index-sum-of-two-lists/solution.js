/**
 * @param {string[]} list1
 * @param {string[]} list2
 * @return {string[]}
 */
var findRestaurant = function (list1, list2) {
  const index1 = new Map();
  list1.forEach((s, i) => index1.set(s, i));
  let best = Infinity, result = [];
  list2.forEach((s, j) => {
    const i = index1.get(s);
    if (i === undefined) return;
    if (i + j < best) {
      best = i + j; // strictly better: start a new answer list
      result = [s];
    } else if (i + j === best) {
      result.push(s); // a tie: keep both
    }
  });
  return result;
};

module.exports = { findRestaurant };
