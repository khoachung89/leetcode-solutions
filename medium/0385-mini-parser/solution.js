const { NestedInteger } = require("../../tools/js/structures"); // LeetCode provides it

/**
 * @param {string} s
 * @return {NestedInteger}
 */
var deserialize = function (s) {
  if (s[0] !== "[") return new NestedInteger(Number(s)); // a bare integer
  const stack = []; // the lists that are open right now, innermost last
  let result = null;
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (c === "[") stack.push(new NestedInteger()); // an empty list
    else if (c === "-" || (c >= "0" && c <= "9")) {
      let j = i + 1;
      while (j < s.length && s[j] >= "0" && s[j] <= "9") j++;
      stack[stack.length - 1].add(new NestedInteger(Number(s.slice(i, j))));
      i = j;
      continue;
    } else if (c === "]") {
      const done = stack.pop();
      if (stack.length > 0) stack[stack.length - 1].add(done); // a finished inner list joins its parent
      else result = done; // the outermost list is closed
    }
    i++; // "," needs no action
  }
  return result;
};

module.exports = { deserialize };
