/**
 * @param {number} n
 * @return {number}
 */
function nextBeautifulNumber(n) {
  const count = new Array(10);
  const balanced = (x) => {
    count.fill(0);
    while (x > 0) {
      count[x % 10]++;
      x = Math.floor(x / 10);
    }
    // every digit that appears must appear exactly as many times as its value
    for (let d = 0; d < 10; d++) {
      if (count[d] !== 0 && count[d] !== d) return false;
    }
    return true;
  };

  // The answer is at most 1224444 (the smallest balanced 7-digit number),
  // so trying candidates one by one stays fast for n <= 10^6.
  let x = n + 1;
  while (!balanced(x)) x++;
  return x;
}

module.exports = { nextBeautifulNumber };
