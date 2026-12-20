/**
 * @param {string} pattern
 * @return {string}
 */
var smallestNumber = function (pattern) {
  let out = "";
  const stack = [];
  for (let i = 0; i <= pattern.length; i++) {
    stack.push(String(i + 1));
    // an 'I' (or the end) closes a run of 'D's: flush it in reverse
    if (i === pattern.length || pattern[i] === "I") {
      while (stack.length) out += stack.pop();
    }
  }
  return out;
};

module.exports = { smallestNumber };
