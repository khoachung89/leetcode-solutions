/**
 * @param {string[]} names
 * @return {string[]}
 */
var getFolderNames = function (names) {
  const nextK = new Map(); // name in use -> next suffix number to try
  const result = [];
  for (const name of names) {
    if (!nextK.has(name)) {
      nextK.set(name, 1);
      result.push(name);
      continue;
    }
    let k = nextK.get(name);
    while (nextK.has(`${name}(${k})`)) k++;
    const newName = `${name}(${k})`;
    nextK.set(name, k + 1);
    nextK.set(newName, 1);
    result.push(newName);
  }
  return result;
};

module.exports = { getFolderNames };
