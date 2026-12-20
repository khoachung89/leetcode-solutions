/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
var licenseKeyFormatting = function (s, k) {
  const chars = s.replace(/-/g, "").toUpperCase();
  // Only the first group may be short, so cut groups from the right end.
  const first = chars.length % k || k;
  const groups = chars.length ? [chars.slice(0, first)] : [];
  for (let i = first; i < chars.length; i += k) groups.push(chars.slice(i, i + k));
  return groups.join("-");
};

module.exports = { licenseKeyFormatting };
