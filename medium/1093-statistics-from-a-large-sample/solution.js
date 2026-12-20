/**
 * @param {number[]} count
 * @return {number[]}
 */
var sampleStats = function (count) {
  let total = 0;
  let sum = 0;
  let minimum = -1;
  let maximum = -1;
  let mode = 0;
  for (let k = 0; k < 256; k++) {
    if (count[k] === 0) continue;
    if (minimum < 0) minimum = k;
    maximum = k;
    total += count[k];
    sum += k * count[k]; // stays below 2^53
    if (count[k] > count[mode]) mode = k;
  }

  // The value at this 0-based position of the sorted sample.
  const valueAt = (index) => {
    let seen = 0;
    for (let k = 0; k < 256; k++) {
      seen += count[k];
      if (seen > index) return k;
    }
    return 255;
  };

  const median = (valueAt(Math.floor((total - 1) / 2)) + valueAt(Math.floor(total / 2))) / 2;
  return [minimum, maximum, sum / total, median, mode];
};

module.exports = { sampleStats };
