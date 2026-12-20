/**
 * @param {string} code
 * @return {boolean}
 */
var isValid = function (code) {
  const n = code.length;
  const stack = []; // names of the open tags, innermost last
  let i = 0;
  while (i < n) {
    // Everything must sit inside the single outer tag.
    if (i > 0 && stack.length === 0) return false;
    if (code.startsWith("<![CDATA[", i)) {
      if (stack.length === 0) return false;
      const j = code.indexOf("]]>", i + 9);
      if (j < 0) return false;
      i = j + 3; // CDATA content is skipped as plain text
    } else if (code.startsWith("</", i)) {
      const j = code.indexOf(">", i + 2);
      if (j < 0) return false;
      const name = code.slice(i + 2, j);
      if (stack.length === 0 || stack[stack.length - 1] !== name) return false;
      stack.pop();
      i = j + 1;
    } else if (code[i] === "<") {
      const j = code.indexOf(">", i + 1);
      if (j < 0) return false;
      const name = code.slice(i + 1, j);
      if (!/^[A-Z]{1,9}$/.test(name)) return false;
      stack.push(name);
      i = j + 1;
    } else {
      if (stack.length === 0) return false;
      i++;
    }
  }
  return n > 0 && stack.length === 0;
};

module.exports = { isValid };
