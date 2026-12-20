/**
 * @param {string} sentence
 * @param {number} discount
 * @return {string}
 */
var discountPrices = function (sentence, discount) {
  const words = sentence.split(" ");
  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    if (w.length > 1 && w[0] === "$" && /^[0-9]+$/.test(w.slice(1))) {
      // price * (100 - discount) is the new price in cents, exactly (at most ~1e12, safe in a double)
      const cents = Number(w.slice(1)) * (100 - discount);
      const whole = Math.floor(cents / 100);
      const frac = cents % 100;
      words[i] = "$" + whole + "." + String(frac).padStart(2, "0");
    }
  }
  return words.join(" ");
};

module.exports = { discountPrices };
