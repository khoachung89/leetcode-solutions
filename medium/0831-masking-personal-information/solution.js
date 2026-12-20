/**
 * @param {string} s
 * @return {string}
 */
var maskPII = function (s) {
  const at = s.indexOf("@");
  if (at !== -1) {
    // Email: lowercase, keep the first and last letters of the name.
    s = s.toLowerCase();
    return s[0] + "*****" + s.slice(at - 1);
  }
  const digits = s.replace(/\D/g, "");
  const local = "***-***-" + digits.slice(-4);
  const country = digits.length - 10;
  if (country === 0) return local;
  return "+" + "*".repeat(country) + "-" + local;
};

module.exports = { maskPII };
