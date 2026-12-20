/**
 * @param {string} sentence1
 * @param {string} sentence2
 * @return {boolean}
 */
var areSentencesSimilar = function (sentence1, sentence2) {
  let a = sentence1.split(" "), b = sentence2.split(" ");
  if (a.length > b.length) [a, b] = [b, a]; // a is the shorter one
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  let j = 0;
  while (j < a.length - i && a[a.length - 1 - j] === b[b.length - 1 - j]) j++;
  return i + j === a.length;
};

module.exports = { areSentencesSimilar };
