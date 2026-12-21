/**
 * @param {number} n
 * @return {string[]}
 */
var validStrings = function (n) {
  const out = [];
  const buf = [];
  const build = (i) => {
    if (i === n) {
      out.push(buf.join(""));
      return;
    }
    // a '0' is allowed only when the previous character is not '0'
    if (i === 0 || buf[i - 1] === "1") {
      buf.push("0");
      build(i + 1);
      buf.pop();
    }
    buf.push("1"); // a '1' is always allowed
    build(i + 1);
    buf.pop();
  };
  build(0);
  return out;
};

module.exports = { validStrings };
