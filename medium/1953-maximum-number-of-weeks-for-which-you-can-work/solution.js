/**
 * @param {number[]} milestones
 * @return {number}
 */
var numberOfWeeks = function (milestones) {
  let total = 0;
  let biggest = 0;
  for (const m of milestones) {
    total += m;
    if (m > biggest) biggest = m;
  }
  const rest = total - biggest;
  // the largest project can be interleaved with the others only if
  // it has at most one more milestone than all the others together
  return biggest <= rest + 1 ? total : 2 * rest + 1;
};

module.exports = { numberOfWeeks };
