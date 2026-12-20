/**
 * @param {number} n
 * @param {number} presses
 * @return {number}
 */
var flipLights = function (n, presses) {
  // The pattern of all four buttons repeats every 6 bulbs, so the first 6 decide everything.
  const m = Math.min(n, 6);
  const masks = [0, 0, 0, 0]; // which of the first m bulbs each button flips (bit i = bulb i + 1)
  for (let i = 0; i < m; i++) {
    const label = i + 1;
    masks[0] |= 1 << i;
    if (label % 2 === 0) masks[1] |= 1 << i;
    if (label % 2 === 1) masks[2] |= 1 << i;
    if (label % 3 === 1) masks[3] |= 1 << i;
  }
  const states = new Set();
  // Pressing a button twice cancels out, so only the parity of each button matters.
  for (let choice = 0; choice < 16; choice++) {
    let used = 0;
    for (let b = 0; b < 4; b++) used += (choice >> b) & 1;
    // 'used' presses are needed; the rest must pair up (same button twice) to cancel.
    if (used > presses || (presses - used) % 2 === 1) continue;
    let state = 0;
    for (let b = 0; b < 4; b++) if ((choice >> b) & 1) state ^= masks[b];
    states.add(state);
  }
  return states.size;
};

module.exports = { flipLights };
