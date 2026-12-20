/**
 * Every way to write the digit string `part` as a valid number.
 * @param {string} part
 * @return {string[]}
 */
function numbers(part) {
  if (part.length === 1) return [part];
  if (part[0] === "0" && part[part.length - 1] === "0") return []; // "00", "010"
  if (part[0] === "0") return ["0." + part.slice(1)]; // only "0.xyz" works
  if (part[part.length - 1] === "0") return [part]; // a decimal would end in 0
  const out = [part];
  for (let i = 1; i < part.length; i++) out.push(part.slice(0, i) + "." + part.slice(i));
  return out;
}

/**
 * @param {string} s
 * @return {string[]}
 */
var ambiguousCoordinates = function (s) {
  const digits = s.slice(1, -1);
  const result = [];
  for (let cut = 1; cut < digits.length; cut++) {
    const lefts = numbers(digits.slice(0, cut));
    const rights = numbers(digits.slice(cut));
    for (const x of lefts) for (const y of rights) result.push(`(${x}, ${y})`);
  }
  return result;
};

module.exports = { ambiguousCoordinates };
