/**
 * @param {number[]} player1
 * @param {number[]} player2
 * @return {number}
 */
var isWinner = function (player1, player2) {
  const score = (p) => {
    let total = 0;
    for (let i = 0; i < p.length; i++) {
      const strike = (i >= 1 && p[i - 1] === 10) || (i >= 2 && p[i - 2] === 10);
      total += strike ? 2 * p[i] : p[i];
    }
    return total;
  };
  const a = score(player1), b = score(player2);
  return a > b ? 1 : b > a ? 2 : 0;
};

module.exports = { isWinner };
