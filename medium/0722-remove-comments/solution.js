/**
 * @param {string[]} source
 * @return {string[]}
 */
var removeComments = function (source) {
  const result = [];
  let inBlock = false;
  let current = []; // characters of the output line being built (it can span source lines)
  for (const line of source) {
    let i = 0;
    const n = line.length;
    while (i < n) {
      if (inBlock) {
        if (line.startsWith("*/", i)) {
          inBlock = false;
          i += 2;
        } else {
          i++;
        }
      } else if (line.startsWith("/*", i)) {
        inBlock = true;
        i += 2;
      } else if (line.startsWith("//", i)) {
        break; // the rest of this line is a comment
      } else {
        current.push(line[i]);
        i++;
      }
    }
    if (!inBlock && current.length > 0) {
      result.push(current.join(""));
      current = [];
    }
  }
  return result;
};

module.exports = { removeComments };
