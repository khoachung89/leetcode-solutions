function maxProduct(nums) {
  // Track the two largest values in one pass.
  let first = 0;
  let second = 0;
  for (const x of nums) {
    if (x > first) {
      second = first;
      first = x;
    } else if (x > second) {
      second = x;
    }
  }
  return (first - 1) * (second - 1);
}

module.exports = { maxProduct };
