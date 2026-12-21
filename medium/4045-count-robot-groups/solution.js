// exact times as [num, den] (den > 0); null means never
function le(a, b) {
  if (b === null) return true;
  if (a === null) return false;
  return BigInt(a[0]) * BigInt(b[1]) <= BigInt(b[0]) * BigInt(a[1]);
}

/**
 * @param {number[]} position
 * @param {number[]} speed
 * @param {number} distance
 * @return {number}
 */
var countGroups = function (position, speed, distance) {
  const n = position.length;
  const absorbed = new Array(n).fill(null); // time robot i joins the group ahead of it
  const stack = []; // alive-chain to the right: top is nearest, absorb times increase downwards
  for (let i = n - 1; i >= 0; i--) {
    const p = position[i];
    const v = speed[i];
    let start = [0, 1];
    let hit = null;
    while (stack.length) {
      const j = stack[stack.length - 1];
      const end = absorbed[j]; // j leads the group ahead during [start, end]
      const gap0 = position[j] - p - distance; // gap(t) - distance = gap0 + (speed[j] - v) * t
      if (BigInt(gap0) * BigInt(start[1]) + BigInt(speed[j] - v) * BigInt(start[0]) <= 0n) {
        hit = start;
      } else if (v > speed[j]) {
        const t = [gap0, v - speed[j]];
        if (le(t, end)) hit = t;
      }
      if (hit !== null) {
        if (end !== null && le(end, hit)) stack.pop(); // j disappears at the same moment
        break;
      }
      stack.pop(); // j is gone before robot i reaches it
      start = end;
    }
    absorbed[i] = hit;
    if (hit === null) stack.length = 0; // robot i hides everyone further right
    stack.push(i);
  }
  return absorbed.filter((t) => t === null).length;
};

module.exports = { countGroups };
