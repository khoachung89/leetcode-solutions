/**
 * @param {string} colors
 * @return {boolean}
 */
var winnerOfGame = function (colors) {
  let alice = 0; // moves available to each player
  let bob = 0;
  for (let i = 1; i + 1 < colors.length; i++) {
    if (colors[i - 1] === colors[i] && colors[i] === colors[i + 1]) {
      if (colors[i] === "A") alice++;
      else bob++;
    }
  }
  return alice > bob;
};

module.exports = { winnerOfGame };
