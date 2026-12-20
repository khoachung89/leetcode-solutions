/**
 * @param {string} num
 * @return {number[]}
 */
var splitIntoFibonacci = function (num) {
  const limit = 2 ** 31 - 1;
  const n = num.length;
  const seq = [];
  const dfs = (i) => {
    if (i === n) return seq.length >= 3;
    let val = 0;
    for (let j = i; j < n; j++) {
      if (j > i && num[i] === "0") break; // a piece longer than one digit may not start with 0
      val = val * 10 + (num.charCodeAt(j) - 48);
      if (val > limit) break;
      if (seq.length >= 2) {
        const need = seq[seq.length - 1] + seq[seq.length - 2];
        if (val < need) continue; // read more digits
        if (val > need) break; // longer pieces only grow
      }
      seq.push(val);
      if (dfs(j + 1)) return true;
      seq.pop();
    }
    return false;
  };
  return dfs(0) ? seq : [];
};

module.exports = { splitIntoFibonacci };
