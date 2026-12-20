/**
 * @param {string} key
 * @param {string} message
 * @return {string}
 */
var decodeMessage = function (key, message) {
  const table = new Map([[" ", " "]]);
  for (const ch of key) {
    if (ch !== " " && !table.has(ch)) {
      table.set(ch, String.fromCharCode(97 + table.size - 1));
    }
  }
  let out = "";
  for (const ch of message) out += table.get(ch);
  return out;
};

module.exports = { decodeMessage };
