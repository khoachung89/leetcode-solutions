/**
 * @param {string} address
 * @return {string}
 */
var defangIPaddr = function (address) {
  const parts = [];
  for (const ch of address) parts.push(ch === "." ? "[.]" : ch);
  return parts.join("");
};

module.exports = { defangIPaddr };
