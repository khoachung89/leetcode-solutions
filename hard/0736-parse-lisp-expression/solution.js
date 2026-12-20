/**
 * @param {string} expression
 * @return {number}
 */
var evaluate = function (expression) {
  const s = expression;
  const scopes = []; // stack of maps, innermost scope last
  let pos = 0;

  const readToken = () => {
    const start = pos;
    while (s[pos] !== " " && s[pos] !== ")") pos++;
    return s.slice(start, pos);
  };
  const lookup = (name) => {
    for (let i = scopes.length - 1; i >= 0; i--) {
      if (scopes[i].has(name)) return scopes[i].get(name);
    }
    throw new Error("unknown variable " + name);
  };
  const isLower = (c) => c >= "a" && c <= "z";

  const parse = () => {
    if (s[pos] !== "(") {
      const token = readToken();
      if (token[0] === "-" || (token[0] >= "0" && token[0] <= "9")) return parseInt(token, 10);
      return lookup(token);
    }
    pos++; // "("
    const op = readToken();
    pos++; // space after the keyword
    if (op === "add" || op === "mult") {
      const a = parse();
      pos++; // space
      const b = parse();
      pos++; // ")"
      return op === "add" ? a + b : a * b;
    }
    scopes.push(new Map()); // let
    while (isLower(s[pos])) {
      const start = pos;
      const name = readToken();
      if (s[pos] === ")") {
        pos = start; // a lone variable is the final expression
        break;
      }
      pos++; // space
      scopes[scopes.length - 1].set(name, parse());
      pos++; // space
    }
    const value = parse();
    pos++; // ")"
    scopes.pop();
    return value;
  };

  return parse();
};

module.exports = { evaluate };
