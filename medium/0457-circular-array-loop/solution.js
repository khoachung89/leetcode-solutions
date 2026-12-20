/**
 * @param {number[]} nums
 * @return {boolean}
 */
var circularArrayLoop = function (nums) {
  const n = nums.length;
  const nxt = (i) => (((i + nums[i]) % n) + n) % n; // JS % can be negative
  // Same direction as the start and not a zeroed (dead) slot.
  const ok = (i, forward) => nums[i] !== 0 && nums[i] > 0 === forward;

  for (let start = 0; start < n; start++) {
    if (nums[start] === 0) continue; // already proven not to reach a valid cycle
    const forward = nums[start] > 0;
    let slow = start;
    let fast = nxt(start);
    // Floyd: advance while the next steps keep the same direction.
    while (ok(fast, forward) && ok(nxt(fast), forward)) {
      if (slow === fast) {
        if (slow === nxt(slow)) break; // a self-loop has length 1: not valid
        return true;
      }
      slow = nxt(slow);
      fast = nxt(nxt(fast));
    }
    // No valid cycle through this path: zero out the same-direction run starting here.
    let i = start;
    while (ok(i, forward)) {
      const j = nxt(i);
      nums[i] = 0;
      i = j;
    }
  }
  return false;
};

module.exports = { circularArrayLoop };
