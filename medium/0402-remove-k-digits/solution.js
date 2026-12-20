/**
 * @param {string} num
 * @param {number} k
 * @return {string}
 */
var removeKdigits = function (num, k) {
  const stack = [];
  for (const ch of num) {
    while (k > 0 && stack.length && stack[stack.length - 1] > ch) {
      stack.pop();
      k--;
    }
    stack.push(ch);
  }
  stack.length -= k;
  let i = 0;
  while (i < stack.length && stack[i] === "0") i++;
  const result = stack.slice(i).join("");
  return result || "0";
};

module.exports = { removeKdigits };
