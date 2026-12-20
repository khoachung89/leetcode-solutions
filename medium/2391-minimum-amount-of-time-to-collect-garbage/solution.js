/**
 * @param {string[]} garbage
 * @param {number[]} travel
 * @return {number}
 */
var garbageCollection = function (garbage, travel) {
  let total = 0;
  const last = { M: 0, P: 0, G: 0 }; // last house index holding each kind
  garbage.forEach((house, i) => {
    total += house.length; // one minute per unit of garbage
    for (const kind of house) last[kind] = i;
  });
  // prefix[i] = minutes to drive from house 0 to house i
  const prefix = new Array(garbage.length).fill(0);
  for (let i = 0; i < travel.length; i++) prefix[i + 1] = prefix[i] + travel[i];
  for (const i of Object.values(last)) total += prefix[i];
  return total;
};

module.exports = { garbageCollection };
