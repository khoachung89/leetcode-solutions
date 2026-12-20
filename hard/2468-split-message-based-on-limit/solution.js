/**
 * @param {string} message
 * @param {number} limit
 * @return {string[]}
 */
var splitMessage = function (message, limit) {
  const n = message.length;
  let digitSum = 0; // total number of digits in the indexes 1..k
  let k = 0;
  while (true) {
    k++;
    const d = String(k).length;
    digitSum += d;
    // Even the shortest possible suffix "<i/k>" leaves no room: give up.
    if (3 + 2 * d >= limit) return [];
    // Room for text over all k parts: each part loses 3 + len(i) + d chars.
    if (k * (limit - 3 - d) - digitSum >= n) break;
  }

  const parts = [];
  let pos = 0;
  for (let i = 1; i <= k; i++) {
    const suffix = `<${i}/${k}>`;
    const take = limit - suffix.length;
    parts.push(message.slice(pos, pos + take) + suffix);
    pos += take;
  }
  return parts;
};

module.exports = { splitMessage };
