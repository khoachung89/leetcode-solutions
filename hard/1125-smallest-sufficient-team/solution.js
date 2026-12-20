/**
 * @param {string[]} req_skills
 * @param {string[][]} people
 * @return {number[]}
 */
var smallestSufficientTeam = function (req_skills, people) {
  const bit = new Map(req_skills.map((s, i) => [s, i]));
  const masks = people.map((p) => p.reduce((m, s) => (bit.has(s) ? m | (1 << bit.get(s)) : m), 0));
  const full = (1 << req_skills.length) - 1;
  const size = new Array(full + 1).fill(Infinity); // fewest people covering exactly mask m
  const prev = new Int32Array(full + 1).fill(-1); // mask we came from
  const who = new Int32Array(full + 1).fill(-1); // person added on that step
  size[0] = 0;
  // Adding a person never removes skills, so increasing order finishes each mask first.
  for (let m = 0; m <= full; m++) {
    if (size[m] === Infinity) continue;
    for (let i = 0; i < masks.length; i++) {
      const nm = m | masks[i];
      if (nm !== m && size[m] + 1 < size[nm]) {
        size[nm] = size[m] + 1;
        prev[nm] = m;
        who[nm] = i;
      }
    }
  }
  const team = [];
  for (let m = full; m !== 0; m = prev[m]) team.push(who[m]);
  return team;
};

module.exports = { smallestSufficientTeam };
