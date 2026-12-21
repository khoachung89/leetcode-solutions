/**
 * @param {string} s
 * @return {string}
 */
var decryptMessage = function (s) {
  return s
    .split(" ")
    .map((token) => {
      const [letters, key] = token.split("#");
      const shift = Number(key) % 26;
      let word = "";
      for (const c of letters) {
        word += String.fromCharCode(((c.charCodeAt(0) - 97 - shift + 26) % 26) + 97);
      }
      return word;
    })
    .join(" ");
};

module.exports = { decryptMessage };
