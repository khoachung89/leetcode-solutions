/**
 * @param {string} s
 * @param {number[]} answers
 * @return {number}
 */
var scoreOfStudents = function (s, answers) {
  const CAP = 1001; // stands for "any value above 1000"
  const nums = [];
  const ops = [];
  for (let i = 0; i < s.length; i++) {
    if (i % 2 === 0) nums.push(s.charCodeAt(i) - 48);
    else ops.push(s[i]);
  }

  // correct value: multiplication before addition, left to right
  let correct = 0;
  let term = nums[0];
  for (let i = 0; i < ops.length; i++) {
    if (ops[i] === "*") term *= nums[i + 1];
    else {
      correct += term;
      term = nums[i + 1];
    }
  }
  correct += term;

  const n = nums.length;
  // dp[i][j]: every value nums[i..j] can take under some bracketing, capped at CAP
  const dp = [];
  for (let i = 0; i < n; i++) {
    dp.push([]);
    for (let j = 0; j < n; j++) dp[i].push(new Set());
    dp[i][i].add(nums[i]);
  }
  for (let len = 2; len <= n; len++) {
    for (let i = 0; i + len - 1 < n; i++) {
      const j = i + len - 1;
      const cur = dp[i][j];
      for (let k = i; k < j; k++) {
        const plus = ops[k] === "+";
        for (const a of dp[i][k]) {
          for (const b of dp[k + 1][j]) {
            cur.add(Math.min(plus ? a + b : a * b, CAP));
          }
        }
      }
    }
  }
  const possible = dp[0][n - 1];

  let score = 0;
  for (const ans of answers) {
    if (ans === correct) score += 5;
    else if (possible.has(ans)) score += 2;
  }
  return score;
};

module.exports = { scoreOfStudents };
