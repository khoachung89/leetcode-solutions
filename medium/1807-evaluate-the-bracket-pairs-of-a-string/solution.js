/**
 * @param {string} s
 * @param {string[][]} knowledge
 * @return {string}
 */
var evaluate = function (s, knowledge) {
  const known = new Map(knowledge);
  const out = [];
  let i = 0;
  while (i < s.length) {
    if (s[i] === "(") {
      const j = s.indexOf(")", i);
      const v = known.get(s.slice(i + 1, j));
      out.push(v === undefined ? "?" : v);
      i = j + 1;
    } else {
      out.push(s[i]);
      i++;
    }
  }
  return out.join("");
};

module.exports = { evaluate };
