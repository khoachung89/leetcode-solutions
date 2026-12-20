/**
 * @param {string} encodedText
 * @param {number} rows
 * @return {string}
 */
var decodeCiphertext = function (encodedText, rows) {
  const cols = Math.floor(encodedText.length / rows);
  const out = [];
  // Every original character sits on a diagonal that starts in row 0.
  for (let start = 0; start < cols; start++) {
    for (let r = 0, c = start; r < rows && c < cols; r++, c++) {
      out.push(encodedText[r * cols + c]);
    }
  }
  return out.join("").replace(/ +$/, "");
};

module.exports = { decodeCiphertext };
