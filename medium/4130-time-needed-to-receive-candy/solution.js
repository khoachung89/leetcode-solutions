/**
 * @param {number} numAdults
 * @param {number} numChildren
 * @return {number}
 */
var candyDistribution = function (numAdults, numChildren) {
  let adults = numAdults;
  let children = numChildren + 1; // Bob is the last child
  let time = 0;
  for (;;) {
    // Candies left over by the adults' queue go to the children.
    const childShare = 8 + Math.max(0, 4 - adults);
    if (children <= childShare) return time; // Bob is within reach of this bag
    const adultShare = 4 + Math.max(0, 8 - children);
    adults -= Math.min(adults, adultShare);
    children -= childShare;
    time += 5;
  }
};

module.exports = { candyDistribution };
