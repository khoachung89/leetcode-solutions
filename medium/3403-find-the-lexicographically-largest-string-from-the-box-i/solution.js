/**
 * @param {string} word
 * @param {number} numFriends
 * @return {string}
 */
var answerString = function (word, numFriends) {
  if (numFriends === 1) return word;
  const longest = word.length - numFriends + 1; // the other friends need at least one letter each
  let best = "";
  for (let i = 0; i < word.length; i++) {
    const cand = word.substring(i, i + longest);
    if (cand > best) best = cand;
  }
  return best;
};

module.exports = { answerString };
