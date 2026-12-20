/**
 * @param {string} s
 * @return {string}
 */
var originalDigits = function (s) {
  const c = new Array(26).fill(0);
  for (const ch of s) c[ch.charCodeAt(0) - 97]++;
  const n = (ch) => c[ch.charCodeAt(0) - 97];

  const d = new Array(10).fill(0);
  // letters that belong to exactly one digit word
  d[0] = n("z"); // zero
  d[2] = n("w"); // two
  d[4] = n("u"); // four
  d[6] = n("x"); // six
  d[8] = n("g"); // eight
  // letters that become unique once the digits above are removed
  d[3] = n("h") - d[8]; // three, eight
  d[5] = n("f") - d[4]; // five, four
  d[7] = n("s") - d[6]; // seven, six
  d[1] = n("o") - d[0] - d[2] - d[4]; // one, zero, two, four
  d[9] = n("i") - d[5] - d[6] - d[8]; // nine, five, six, eight

  let out = "";
  for (let i = 0; i < 10; i++) out += String(i).repeat(d[i]);
  return out;
};

module.exports = { originalDigits };
