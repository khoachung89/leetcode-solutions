/**
 * @param {number[][]} logs
 * @param {number} k
 * @return {number[]}
 */
var findingUsersActiveMinutes = function (logs, k) {
  const minutes = new Map(); // user id -> set of distinct minutes
  for (const [user, t] of logs) {
    if (!minutes.has(user)) minutes.set(user, new Set());
    minutes.get(user).add(t);
  }
  const answer = new Array(k).fill(0);
  for (const s of minutes.values()) answer[s.size - 1]++;
  return answer;
};

module.exports = { findingUsersActiveMinutes };
