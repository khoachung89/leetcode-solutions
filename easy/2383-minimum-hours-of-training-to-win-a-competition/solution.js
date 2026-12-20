/**
 * @param {number} initialEnergy
 * @param {number} initialExperience
 * @param {number[]} energy
 * @param {number[]} experience
 * @return {number}
 */
var minNumberOfHours = function (initialEnergy, initialExperience, energy, experience) {
  // Energy only goes down, so we just need strictly more than the total drain.
  const totalEnergy = energy.reduce((a, b) => a + b, 0);
  let hours = Math.max(0, totalEnergy + 1 - initialEnergy);
  // Experience grows after each win, so check each opponent in order.
  let exp = initialExperience;
  for (const e of experience) {
    if (exp <= e) {
      hours += e + 1 - exp;
      exp = e + 1;
    }
    exp += e;
  }
  return hours;
};

module.exports = { minNumberOfHours };
