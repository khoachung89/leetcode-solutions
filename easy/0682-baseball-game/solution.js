/**
 * @param {string[]} operations
 * @return {number}
 */
var calPoints = function (operations) {
  const scores = []; // a stack of the valid scores so far
  for (const op of operations) {
    if (op === "+") scores.push(scores[scores.length - 1] + scores[scores.length - 2]);
    else if (op === "D") scores.push(2 * scores[scores.length - 1]);
    else if (op === "C") scores.pop();
    else scores.push(parseInt(op, 10));
  }
  return scores.reduce((a, b) => a + b, 0);
};

module.exports = { calPoints };
