/**
 * @param {string} num
 * @return {boolean}
 */
var digitCount = function (num) {
  const freq = new Array(10).fill(0);
  for (const c of num) freq[c.charCodeAt(0) - 48]++;
  // digit i of num must say how many times i appears
  for (let i = 0; i < num.length; i++) {
    if (freq[i] !== num.charCodeAt(i) - 48) return false;
  }
  return true;
};

module.exports = { digitCount };
