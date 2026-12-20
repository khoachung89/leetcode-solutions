/**
 * @param {string} num
 * @return {boolean}
 */
var sumGame = function (num) {
  const half = num.length / 2;
  let diff = 0; // left digit sum minus right digit sum
  let qLeft = 0;
  let qRight = 0;
  for (let i = 0; i < num.length; i++) {
    const ch = num[i];
    if (ch === "?") {
      if (i < half) qLeft++;
      else qRight++;
    } else if (i < half) diff += ch.charCodeAt(0) - 48;
    else diff -= ch.charCodeAt(0) - 48;
  }
  // Odd number of '?': Alice moves last and can always break equality.
  if ((qLeft + qRight) % 2 === 1) return true;
  // Bob wins only when the digit gap is exactly 9 per pair of extra '?' on the other side.
  return 2 * diff !== 9 * (qRight - qLeft);
};

module.exports = { sumGame };
