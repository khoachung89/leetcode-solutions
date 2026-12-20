/**
 * @param {string[]} positive_feedback
 * @param {string[]} negative_feedback
 * @param {string[]} report
 * @param {number[]} student_id
 * @param {number} k
 * @return {number[]}
 */
var topStudents = function (positive_feedback, negative_feedback, report, student_id, k) {
  const weight = new Map();
  for (const w of positive_feedback) weight.set(w, 3);
  for (const w of negative_feedback) weight.set(w, -1);
  const scored = report.map((text, i) => {
    let points = 0;
    for (const word of text.split(" ")) points += weight.get(word) || 0;
    return [points, student_id[i]];
  });
  scored.sort((x, y) => y[0] - x[0] || x[1] - y[1]); // higher points first, then smaller id
  return scored.slice(0, k).map((s) => s[1]);
};

module.exports = { topStudents };
