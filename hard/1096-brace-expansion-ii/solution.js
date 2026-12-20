/**
 * @param {string} expression
 * @return {string[]}
 */
var braceExpansionII = function (expression) {
  const s = expression;
  let pos = 0;

  // union := concat (',' concat)*
  const parseUnion = () => {
    const result = new Set();
    for (;;) {
      for (const w of parseConcat()) result.add(w);
      if (pos < s.length && s[pos] === ",") pos++;
      else return result;
    }
  };

  // concat := (letter | '{' union '}')+, a product of the parts
  const parseConcat = () => {
    let result = new Set([""]);
    while (pos < s.length && s[pos] !== "," && s[pos] !== "}") {
      let part;
      if (s[pos] === "{") {
        pos++;
        part = parseUnion();
        pos++; // skip the matching '}'
      } else {
        part = new Set([s[pos]]);
        pos++;
      }
      const next = new Set();
      for (const a of result) for (const b of part) next.add(a + b);
      result = next;
    }
    return result;
  };

  return [...parseUnion()].sort();
};

module.exports = { braceExpansionII };
