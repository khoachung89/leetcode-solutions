/**
 * @param {string} sentence
 * @return {number}
 */
function countValidWords(sentence) {
  const isLower = (c) => c >= "a" && c <= "z";
  const valid = (token) => {
    let hyphens = 0;
    const last = token.length - 1;
    for (let i = 0; i <= last; i++) {
      const c = token[i];
      if (c >= "0" && c <= "9") return false;
      if (c === "-") {
        hyphens++;
        // one hyphen at most, with a lowercase letter on each side
        if (hyphens > 1 || i === 0 || i === last) return false;
        if (!isLower(token[i - 1]) || !isLower(token[i + 1])) return false;
      } else if ("!.,".includes(c) && i !== last) {
        return false; // punctuation only as the final character
      }
    }
    return true;
  };

  let count = 0;
  for (const token of sentence.split(" ")) {
    if (token.length > 0 && valid(token)) count++;
  }
  return count;
}

module.exports = { countValidWords };
