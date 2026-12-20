const BELOW_20 = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine",
  "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen",
  "Seventeen", "Eighteen", "Nineteen"];
const TENS = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];
const SCALES = ["", "Thousand", "Million", "Billion"];

function below1000(n) {
  const out = [];
  if (n >= 100) {
    out.push(BELOW_20[Math.floor(n / 100)], "Hundred");
    n %= 100;
  }
  if (n >= 20) {
    out.push(TENS[Math.floor(n / 10)]);
    n %= 10;
  }
  if (n) out.push(BELOW_20[n]);
  return out;
}

/**
 * @param {number} num
 * @return {string}
 */
var numberToWords = function (num) {
  if (num === 0) return "Zero";
  let words = [];
  let scale = 0;
  while (num > 0) {
    const group = num % 1000; // the lowest three digits
    if (group) {
      const part = below1000(group);
      if (SCALES[scale]) part.push(SCALES[scale]);
      words = part.concat(words);
    }
    num = Math.floor(num / 1000);
    scale++;
  }
  return words.join(" ");
};

module.exports = { numberToWords };
