/**
 * @param {string} s
 * @param {number} minJump
 * @param {number} maxJump
 * @return {boolean}
 */
var canReach = function (s, minJump, maxJump) {
  const n = s.length;
  const reach = new Array(n).fill(false);
  reach[0] = true;
  let window = 0; // reachable indexes in [i - maxJump, i - minJump]
  for (let i = 1; i < n; i++) {
    if (i - minJump >= 0 && reach[i - minJump]) window++; // enters the window
    if (i - maxJump - 1 >= 0 && reach[i - maxJump - 1]) window--; // leaves it
    reach[i] = s[i] === "0" && window > 0;
  }
  return reach[n - 1];
};

module.exports = { canReach };
