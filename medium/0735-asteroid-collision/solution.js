/**
 * @param {number[]} asteroids
 * @return {number[]}
 */
var asteroidCollision = function (asteroids) {
  const stack = [];
  for (const a of asteroids) {
    let alive = true;
    while (alive && a < 0 && stack.length && stack[stack.length - 1] > 0) {
      const top = stack[stack.length - 1];
      if (top < -a) {
        stack.pop(); // the right-mover explodes, keep checking
        continue;
      }
      if (top === -a) stack.pop(); // both explode
      alive = false; // the left-mover explodes
    }
    if (alive) stack.push(a);
  }
  return stack;
};

module.exports = { asteroidCollision };
