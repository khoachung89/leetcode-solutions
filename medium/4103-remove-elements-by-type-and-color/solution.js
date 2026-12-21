/**
 * @param {number[]} types
 * @param {number[]} colors
 * @param {number[]} groupSize
 * @return {boolean}
 */
var canRemoveAll = function (types, colors, groupSize) {
  // Stack of runs [type, color, length]; a run disappears the moment it reaches its group size.
  const stack = [];
  for (let i = 0; i < types.length; i++) {
    const t = types[i];
    const c = colors[i];
    const top = stack[stack.length - 1];
    if (top && top[0] === t && top[1] === c) top[2]++;
    else stack.push([t, c, 1]);
    if (stack[stack.length - 1][2] === groupSize[t]) stack.pop();
  }
  return stack.length === 0;
};

module.exports = { canRemoveAll };
