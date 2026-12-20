/**
 * @param {number} n
 * @param {number} k
 * @return {string}
 */
function crackSafe(n, k) {
  // De Bruijn graph: a node is the last n-1 digits typed (stored as a number in base k),
  // an edge "type digit d" leads to (node * k + d) mod k^(n-1) and stands for one n-digit code.
  // An Euler circuit uses every edge, so every code, exactly once (Hierholzer, iterative).
  const nodes = k ** (n - 1);
  const nextDigit = new Array(nodes).fill(0); // next unused out-edge of each node
  const stack = [[0, -1]]; // [node, digit typed to reach it]; start at "00..0"
  const digits = [];
  while (stack.length) {
    const [node, d] = stack[stack.length - 1];
    if (nextDigit[node] < k) {
      const e = nextDigit[node]++;
      stack.push([(node * k + e) % nodes, e]);
    } else {
      stack.pop();
      if (d >= 0) digits.push(d);
    }
  }
  digits.reverse();
  return "0".repeat(n - 1) + digits.join("");
}

module.exports = { crackSafe };
