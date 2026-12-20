/**
 * @param {string} s
 * @return {string[]}
 */
var cellsInRange = function (s) {
  // format "<col><row>:<col><row>"
  const result = [];
  for (let c = s.charCodeAt(0); c <= s.charCodeAt(3); c++) {
    // columns outer: column-major order
    for (let r = s.charCodeAt(1); r <= s.charCodeAt(4); r++) {
      result.push(String.fromCharCode(c, r));
    }
  }
  return result;
};

module.exports = { cellsInRange };
