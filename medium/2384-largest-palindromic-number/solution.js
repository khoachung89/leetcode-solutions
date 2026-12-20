/**
 * @param {string} num
 * @return {string}
 */
var largestPalindromic = function (num) {
  const cnt = new Array(10).fill(0);
  for (const c of num) cnt[c.charCodeAt(0) - 48]++;
  // Left half: as many pairs as possible, biggest digits first.
  let half = "";
  for (let d = 9; d >= 0; d--) half += String(d).repeat(Math.floor(cnt[d] / 2));
  if (half.length > 0 && half[0] === "0") half = ""; // only zero pairs: leading zeros
  // Middle: the biggest digit with a copy left over.
  let mid = "";
  for (let d = 9; d >= 0; d--) {
    if (cnt[d] % 2 === 1) {
      mid = String(d);
      break;
    }
  }
  const result = half + mid + half.split("").reverse().join("");
  return result.length > 0 ? result : "0";
};

module.exports = { largestPalindromic };
