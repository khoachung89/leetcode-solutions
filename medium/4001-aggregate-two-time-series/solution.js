/**
 * @param {number[][]} series1
 * @param {number[][]} series2
 * @return {number[][]}
 */
var aggregateTimeSeries = function (series1, series2) {
  // Merge the two sorted timestamp lists. Pointer i (j) always sits on the first entry of
  // series1 (series2) whose timestamp is >= the current one, which is exactly the entry whose
  // value a missing timestamp borrows; past the end the value is 0.
  const res = [];
  const n1 = series1.length;
  const n2 = series2.length;
  let i = 0;
  let j = 0;
  while (i < n1 || j < n2) {
    let t;
    if (j >= n2 || (i < n1 && series1[i][0] < series2[j][0])) t = series1[i][0];
    else t = series2[j][0];
    const v1 = i < n1 ? series1[i][1] : 0;
    const v2 = j < n2 ? series2[j][1] : 0;
    res.push([t, v1 + v2]);
    if (i < n1 && series1[i][0] === t) i++;
    if (j < n2 && series2[j][0] === t) j++;
  }
  return res;
};

module.exports = { aggregateTimeSeries };
