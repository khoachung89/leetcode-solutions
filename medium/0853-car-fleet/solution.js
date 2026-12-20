/**
 * @param {number} target
 * @param {number[]} position
 * @param {number[]} speed
 * @return {number}
 */
var carFleet = function (target, position, speed) {
  const order = position.map((_, i) => i).sort((a, b) => position[b] - position[a]); // closest to the target first
  let fleets = 0;
  let leadDist = 0; // the fleet ahead; time = dist / speed (0 before any fleet)
  let leadSpeed = 1;
  for (const i of order) {
    const dist = target - position[i];
    // arrives strictly later than the fleet ahead (compare dist/speed > leadDist/leadSpeed exactly)
    if (dist * leadSpeed > leadDist * speed[i]) {
      fleets++;
      leadDist = dist;
      leadSpeed = speed[i];
    }
    // otherwise it catches up and joins that fleet
  }
  return fleets;
};

module.exports = { carFleet };
