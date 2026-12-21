/**
 * @param {string} s
 * @return {string}
 */
var lexSmallestAfterDeletion = function (s) {
  const remaining = new Array(26).fill(0);
  for (let i = 0; i < s.length; i++) remaining[s.charCodeAt(i) - 97]++;
  const inStack = new Array(26).fill(0);
  const stack = [];
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i) - 97;
    remaining[c]--;
    while (stack.length) {
      const top = stack[stack.length - 1];
      if (top > c && inStack[top] - 1 + remaining[top] >= 1) {
        stack.pop();
        inStack[top]--;
      } else break;
    }
    stack.push(c);
    inStack[c]++;
  }
  while (stack.length && inStack[stack[stack.length - 1]] > 1) inStack[stack.pop()]--;
  return String.fromCharCode(...stack.map((c) => c + 97));
};

module.exports = { lexSmallestAfterDeletion };
