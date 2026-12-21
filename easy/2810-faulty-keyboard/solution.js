/**
 * @param {string} s
 * @return {string}
 */
var finalString = function (s) {
  // The text is reverse(front) + back, read backwards while `flipped` is true.
  const front = [], back = [];
  let flipped = false;
  for (const ch of s) {
    if (ch === "i") flipped = !flipped;
    else if (flipped) front.push(ch); // appending to the reversed text = prepending to the stored one
    else back.push(ch);
  }
  const seq = front.reverse().concat(back);
  if (flipped) seq.reverse();
  return seq.join("");
};

module.exports = { finalString };
