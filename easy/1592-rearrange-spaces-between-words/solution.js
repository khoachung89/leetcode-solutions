/**
 * @param {string} text
 * @return {string}
 */
var reorderSpaces = function (text) {
  let spaces = 0;
  for (const ch of text) if (ch === " ") spaces++;
  const words = text.split(" ").filter((w) => w.length > 0);
  if (words.length === 1) return words[0] + " ".repeat(spaces);
  const gap = Math.floor(spaces / (words.length - 1));
  const extra = spaces % (words.length - 1);
  return words.join(" ".repeat(gap)) + " ".repeat(extra);
};

module.exports = { reorderSpaces };
