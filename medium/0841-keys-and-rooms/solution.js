/**
 * @param {number[][]} rooms
 * @return {boolean}
 */
var canVisitAllRooms = function (rooms) {
  const seen = new Array(rooms.length).fill(false);
  seen[0] = true;
  const stack = [0];
  let count = 1;
  while (stack.length > 0) {
    const room = stack.pop();
    for (const key of rooms[room]) {
      if (!seen[key]) {
        seen[key] = true;
        count++;
        stack.push(key);
      }
    }
  }
  return count === rooms.length;
};

module.exports = { canVisitAllRooms };
