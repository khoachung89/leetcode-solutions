/**
 * @param {number[][]} items1
 * @param {number[][]} items2
 * @return {number[][]}
 */
var mergeSimilarItems = function (items1, items2) {
  const weight = new Array(1001).fill(0); // values are in 1..1000
  for (const [value, w] of items1) weight[value] += w;
  for (const [value, w] of items2) weight[value] += w;
  const result = [];
  for (let v = 1; v <= 1000; v++) if (weight[v] > 0) result.push([v, weight[v]]);
  return result;
};

module.exports = { mergeSimilarItems };
