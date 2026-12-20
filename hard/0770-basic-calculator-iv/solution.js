// A polynomial is a Map from a term key (sorted variable names joined by "*",
// "" for the constant) to its coefficient.
const vars = (key) => (key === "" ? [] : key.split("*"));

const add = (p, q, sign) => {
  const res = new Map(p);
  for (const [term, coef] of q) res.set(term, (res.get(term) || 0) + sign * coef);
  return res;
};

const mul = (p, q) => {
  const res = new Map();
  for (const [t1, c1] of p) {
    for (const [t2, c2] of q) {
      const term = vars(t1).concat(vars(t2)).sort().join("*");
      res.set(term, (res.get(term) || 0) + c1 * c2);
    }
  }
  return res;
};

/**
 * @param {string} expression
 * @param {string[]} evalvars
 * @param {number[]} evalints
 * @return {string[]}
 */
var basicCalculatorIV = function (expression, evalvars, evalints) {
  const known = new Map(evalvars.map((v, i) => [v, evalints[i]]));
  const tokens = expression.match(/[a-z0-9]+|[()+\-*]/g) || [];
  let pos = 0;

  const factor = () => {
    const tok = tokens[pos++];
    if (tok === "(") {
      const p = expr();
      pos++; // skip ")"
      return p;
    }
    if (/^[0-9]/.test(tok)) return new Map([["", Number(tok)]]);
    if (known.has(tok)) return new Map([["", known.get(tok)]]);
    return new Map([[tok, 1]]);
  };

  const term = () => {
    let p = factor();
    while (pos < tokens.length && tokens[pos] === "*") {
      pos++;
      p = mul(p, factor());
    }
    return p;
  };

  const expr = () => {
    let p = term();
    while (pos < tokens.length && (tokens[pos] === "+" || tokens[pos] === "-")) {
      const sign = tokens[pos++] === "+" ? 1 : -1;
      p = add(p, term(), sign);
    }
    return p;
  };

  const poly = expr();
  // Higher degree first; equal degree in lexicographic order of the variable lists
  // (comparing the joined keys gives the same order, since "*" sorts before letters).
  const terms = [...poly.keys()].filter((t) => poly.get(t) !== 0);
  terms.sort((a, b) => vars(b).length - vars(a).length || (a < b ? -1 : a > b ? 1 : 0));
  return terms.map((t) => (t === "" ? String(poly.get(t)) : poly.get(t) + "*" + t));
};

module.exports = { basicCalculatorIV };
