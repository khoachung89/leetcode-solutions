/**
 * @param {number[]} students
 * @param {number[]} sandwiches
 * @return {number}
 */
var countStudents = function (students, sandwiches) {
  // The queue order does not matter: only how many students want each kind.
  const count = [0, 0];
  for (const s of students) count[s]++;
  for (let i = 0; i < sandwiches.length; i++) {
    const kind = sandwiches[i];
    if (count[kind] === 0) return sandwiches.length - i; // nobody left wants it
    count[kind]--;
  }
  return 0;
};

module.exports = { countStudents };
