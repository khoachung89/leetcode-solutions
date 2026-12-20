/**
 * @param {string} s
 * @return {string}
 */
var minRemoveToMakeValid = function (s) {
  const chars = s.split("");
  const openIdx = []; // indexes of '(' still waiting for a partner
  for (let i = 0; i < chars.length; i++) {
    if (chars[i] === "(") {
      openIdx.push(i);
    } else if (chars[i] === ")") {
      if (openIdx.length > 0) openIdx.pop();
      else chars[i] = ""; // ')' with nothing to close
    }
  }
  for (const i of openIdx) chars[i] = ""; // '(' never closed
  return chars.join("");
};

module.exports = { minRemoveToMakeValid };
