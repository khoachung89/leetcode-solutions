/**
 * @param {string} command
 * @return {string}
 */
var interpret = function (command) {
  const out = [];
  let i = 0;
  while (i < command.length) {
    if (command[i] === "G") {
      out.push("G");
      i += 1;
    } else if (command[i + 1] === ")") {
      out.push("o"); // "()"
      i += 2;
    } else {
      out.push("al"); // "(al)"
      i += 4;
    }
  }
  return out.join("");
};

module.exports = { interpret };
