/**
 * @param {number[]} lights
 * @return {number}
 */
var minLights = function (lights) {
  const n = lights.length;
  const diff = new Int32Array(n + 1);
  for (let i = 0; i < n; i++) {
    const v = lights[i];
    if (v > 0) {
      diff[Math.max(0, i - v)]++;
      diff[Math.min(n - 1, i + v) + 1]--;
    }
  }
  const lit = new Uint8Array(n);
  let run = 0;
  for (let i = 0; i < n; i++) { run += diff[i]; lit[i] = run > 0 ? 1 : 0; }
  let bulbs = 0;
  let i = 0;
  while (i < n) {
    if (lit[i]) i++;
    else { bulbs++; i += 3; } // new bulb at i + 1 lights i, i + 1, i + 2
  }
  return bulbs;
};

module.exports = { minLights };
