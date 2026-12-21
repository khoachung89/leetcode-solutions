/**
 * @param {string} s
 * @return {string}
 */
var clearStars = function (s) {
  const stacks = Array.from({ length: 26 }, () => []); // positions of each letter still kept
  const removed = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) {
    if (s[i] === "*") {
      removed[i] = 1;
      for (let c = 0; c < 26; c++) {
        // smallest letter present, its latest copy
        if (stacks[c].length) {
          removed[stacks[c].pop()] = 1;
          break;
        }
      }
    } else {
      stacks[s.charCodeAt(i) - 97].push(i);
    }
  }
  let out = "";
  for (let i = 0; i < s.length; i++) if (!removed[i]) out += s[i];
  return out;
};

module.exports = { clearStars };
