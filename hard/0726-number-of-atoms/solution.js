/**
 * @param {string} formula
 * @return {string}
 */
var countOfAtoms = function (formula) {
  const n = formula.length;
  let i = 0;
  const isDigit = (c) => c >= "0" && c <= "9";
  const isLower = (c) => c >= "a" && c <= "z";
  const readCount = () => {
    const start = i;
    while (i < n && isDigit(formula[i])) i++;
    return i > start ? parseInt(formula.slice(start, i), 10) : 1;
  };
  const add = (map, atom, cnt) => map.set(atom, (map.get(atom) || 0) + cnt);

  const stack = [new Map()];
  while (i < n) {
    const ch = formula[i];
    if (ch === "(") {
      stack.push(new Map());
      i++;
    } else if (ch === ")") {
      i++;
      const mult = readCount();
      const inner = stack.pop();
      const top = stack[stack.length - 1];
      for (const [atom, cnt] of inner) add(top, atom, cnt * mult);
    } else {
      const start = i;
      i++;
      while (i < n && isLower(formula[i])) i++;
      const atom = formula.slice(start, i);
      add(stack[stack.length - 1], atom, readCount());
    }
  }

  const counts = stack[0];
  return [...counts.keys()]
    .sort()
    .map((atom) => atom + (counts.get(atom) > 1 ? String(counts.get(atom)) : ""))
    .join("");
};

module.exports = { countOfAtoms };
