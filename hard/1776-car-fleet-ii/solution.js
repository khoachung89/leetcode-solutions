/**
 * @param {number[][]} cars
 * @return {number[]}
 */
var getCollisionTimes = function (cars) {
  const n = cars.length;
  const answer = new Array(n).fill(-1);
  const stack = []; // indexes of cars ahead that could still be the first one we hit
  for (let i = n - 1; i >= 0; i--) {
    const [pos, speed] = cars[i];
    while (stack.length) {
      const j = stack[stack.length - 1];
      const [pj, sj] = cars[j];
      if (speed <= sj) {
        // never catches car j, and anything j merges into is no faster than j
        stack.pop();
        continue;
      }
      const t = (pj - pos) / (speed - sj);
      if (answer[j] !== -1 && t > answer[j]) {
        // car j has merged into a slower fleet before we reach it
        stack.pop();
        continue;
      }
      answer[i] = t;
      break;
    }
    stack.push(i);
  }
  return answer;
};

module.exports = { getCollisionTimes };
