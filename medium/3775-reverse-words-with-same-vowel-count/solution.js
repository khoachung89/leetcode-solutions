/**
 * @param {string} s
 * @return {string}
 */
var reverseWords = function (s) {
  const vowels = (w) => {
    let c = 0;
    for (const ch of w) if ("aeiou".includes(ch)) c++;
    return c;
  };
  const words = s.split(" ");
  const target = vowels(words[0]);
  for (let i = 1; i < words.length; i++) {
    if (vowels(words[i]) === target) words[i] = words[i].split("").reverse().join("");
  }
  return words.join(" ");
};

module.exports = { reverseWords };
