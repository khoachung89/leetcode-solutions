/**
 * @param {number[]} skill
 * @param {number[]} mana
 * @return {number}
 */
var minTime = function (skill, mana) {
  const n = skill.length;
  const prefix = new Array(n + 1).fill(0); // prefix[i] = skill[0] + ... + skill[i-1]
  for (let i = 0; i < n; i++) prefix[i + 1] = prefix[i] + skill[i];

  const finish = new Array(n).fill(0); // time each wizard finishes the previous potion
  for (const m of mana) {
    // wizard i starts this potion at start + prefix[i] * m, never before finish[i]
    let start = 0;
    for (let i = 0; i < n; i++) start = Math.max(start, finish[i] - prefix[i] * m);
    for (let i = 0; i < n; i++) finish[i] = start + prefix[i + 1] * m;
  }
  return finish[n - 1];
};

module.exports = { minTime };
