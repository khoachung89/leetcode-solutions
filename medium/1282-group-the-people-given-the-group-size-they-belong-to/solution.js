/**
 * @param {number[]} groupSizes
 * @return {number[][]}
 */
var groupThePeople = function (groupSizes) {
  // One open group per size; a group is closed as soon as it reaches its size.
  const res = [];
  const open = new Map();
  groupSizes.forEach((size, person) => {
    if (!open.has(size)) open.set(size, []);
    const g = open.get(size);
    g.push(person);
    if (g.length === size) {
      res.push(g);
      open.set(size, []);
    }
  });
  return res;
};

module.exports = { groupThePeople };
