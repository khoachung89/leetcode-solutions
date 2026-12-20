/**
 * @param {string} senate
 * @return {string}
 */
var predictPartyVictory = function (senate) {
  const n = senate.length;
  // Turn order of each party; arrays with a head pointer act as queues.
  const radiant = [];
  const dire = [];
  for (let i = 0; i < n; i++) (senate[i] === "R" ? radiant : dire).push(i);
  let ri = 0;
  let di = 0;
  while (ri < radiant.length && di < dire.length) {
    const r = radiant[ri++];
    const d = dire[di++];
    // Whoever acts first bans the other's next senator and votes again next round.
    if (r < d) radiant.push(r + n);
    else dire.push(d + n);
  }
  return ri < radiant.length ? "Radiant" : "Dire";
};

module.exports = { predictPartyVictory };
