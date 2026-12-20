/**
 * @param {string} binary
 * @return {string}
 */
var maximumBinaryString = function (binary) {
  const first = binary.indexOf("0");
  if (first === -1) return binary;
  let zeros = 0;
  for (const ch of binary) if (ch === "0") zeros++;
  // All zeros gather after `first`; the block of z zeros becomes z - 1 ones and one zero.
  const n = binary.length;
  const pos = first + zeros - 1;
  return "1".repeat(pos) + "0" + "1".repeat(n - pos - 1);
};

module.exports = { maximumBinaryString };
