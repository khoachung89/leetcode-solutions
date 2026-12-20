/**
 * @param {string} num
 * @return {string}
 */
var largestGoodInteger = function (num) {
  let best = "";
  for (let i = 0; i + 2 < num.length; i++) {
    if (num[i] === num[i + 1] && num[i] === num[i + 2]) {
      const triple = num[i].repeat(3);
      // Equal-length digit strings compare like the numbers they spell.
      if (triple > best) best = triple;
    }
  }
  return best;
};

module.exports = { largestGoodInteger };
