/**
 * @param {string[]} paths
 * @return {string[][]}
 */
var findDuplicate = function (paths) {
  const byContent = new Map(); // content -> full paths
  for (const entry of paths) {
    const parts = entry.split(" ");
    const dir = parts[0];
    for (let i = 1; i < parts.length; i++) {
      const f = parts[i];
      const openAt = f.indexOf("(");
      const name = f.slice(0, openAt);
      const content = f.slice(openAt + 1, -1);
      if (!byContent.has(content)) byContent.set(content, []);
      byContent.get(content).push(dir + "/" + name);
    }
  }
  return [...byContent.values()].filter((g) => g.length > 1);
};

module.exports = { findDuplicate };
