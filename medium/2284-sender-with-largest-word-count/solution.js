/**
 * @param {string[]} messages
 * @param {string[]} senders
 * @return {string}
 */
var largestWordCount = function (messages, senders) {
  const words = new Map();
  for (let i = 0; i < messages.length; i++) {
    let spaces = 0;
    for (const c of messages[i]) if (c === " ") spaces++;
    // words are separated by single spaces: count = spaces + 1
    words.set(senders[i], (words.get(senders[i]) || 0) + spaces + 1);
  }
  let best = "";
  for (const [who, cnt] of words) {
    // more words wins; on a tie the lexicographically larger name wins
    if (best === "" || cnt > words.get(best) || (cnt === words.get(best) && who > best)) best = who;
  }
  return best;
};

module.exports = { largestWordCount };
