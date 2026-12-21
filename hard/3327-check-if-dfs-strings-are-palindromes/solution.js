/**
 * @param {number[]} parent
 * @param {string} s
 * @return {boolean[]}
 */
var findAnswer = function (parent, s) {
  const n = parent.length;
  const children = Array.from({ length: n }, () => []);
  for (let i = 1; i < n; i++) children[parent[i]].push(i); // added in increasing order
  // One post-order walk from the root; every subtree is a contiguous block of it.
  const order = [];
  const start = new Array(n), end = new Array(n);
  const stack = [[0, 0]];
  while (stack.length) {
    const [node, idx] = stack.pop();
    if (idx === 0) start[node] = order.length;
    if (idx < children[node].length) {
      stack.push([node, idx + 1], [children[node][idx], 0]);
    } else {
      order.push(s[node]);
      end[node] = order.length - 1;
    }
  }
  // Manacher on t = #c#c#...#: rad[c] = length of the longest palindrome centred at c.
  const t = "#" + order.join("#") + "#";
  const m = t.length;
  const rad = new Array(m).fill(0);
  let center = 0, right = 0;
  for (let i = 0; i < m; i++) {
    let r = i < right ? Math.min(rad[2 * center - i], right - i) : 0;
    while (i - r - 1 >= 0 && i + r + 1 < m && t[i - r - 1] === t[i + r + 1]) r++;
    rad[i] = r;
    if (i + r > right) {
      center = i;
      right = i + r;
    }
  }
  const ans = new Array(n);
  for (let v = 0; v < n; v++) ans[v] = rad[start[v] + end[v] + 1] >= end[v] - start[v] + 1;
  return ans;
};

module.exports = { findAnswer };
